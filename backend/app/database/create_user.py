import argparse
import asyncio
import getpass
import re
from datetime import UTC, datetime

from pymongo import AsyncMongoClient
from pymongo.errors import DuplicateKeyError

from app.core.config import get_settings
from app.core.security import hash_password

PORTAL_ROLES = {
    "client": {"CLIENT"},
    "employee": {"EMPLOYEE", "MANAGER", "COMPANY_ADMIN"},
    "jobseeker": {"JOB_SEEKER"},
    "investor": {"INVESTOR"},
    "hr": {"HR_MANAGER"},
    "company": {"COMPANY_ADMIN", "CEO", "DIRECTOR"},
}
DEFAULT_ROLES = {
    "client": "CLIENT",
    "employee": "EMPLOYEE",
    "jobseeker": "JOB_SEEKER",
    "investor": "INVESTOR",
    "hr": "HR_MANAGER",
    "company": "COMPANY_ADMIN",
}
EMAIL_PATTERN = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")


async def provision_user(
    portal: str,
    email: str,
    name: str,
    password: str,
    organization_id: str = "demo",
    role: str | None = None,
) -> None:
    normalized_email = email.strip().lower()
    if not EMAIL_PATTERN.fullmatch(normalized_email):
        raise ValueError("Enter a valid email address.")
    if not name.strip():
        raise ValueError("Name cannot be blank.")
    if len(password) < 8:
        raise ValueError("Password must contain at least 8 characters.")
    assigned_role = role or DEFAULT_ROLES[portal]
    if assigned_role not in PORTAL_ROLES[portal]:
        raise ValueError(f"Role '{assigned_role}' is not valid for the {portal} portal.")

    settings = get_settings()
    client = AsyncMongoClient(settings.mongodb_url, serverSelectionTimeoutMS=5000)
    database = client[settings.mongodb_database]
    now = datetime.now(UTC)
    user = {
        "name": name.strip(),
        "email": normalized_email,
        "email_normalized": normalized_email,
        "login_identifier_normalized": normalized_email,
        "password_hash": hash_password(password),
        "portal": portal,
        "role": assigned_role,
        "organization_id": organization_id,
        "status": "active",
        "updated_at": now,
    }

    try:
        await client.admin.command("ping")
        existing = await database["users"].find_one({"email_normalized": normalized_email})
        if existing and existing.get("password_hash"):
            raise ValueError("This account already has credentials; refusing to replace them.")
        if existing:
            await database["users"].update_one(
                {"_id": existing["_id"], "password_hash": {"$exists": False}},
                {"$set": user},
            )
        else:
            user["created_at"] = now
            await database["users"].insert_one(user)
        print(f"Provisioned {portal} account for {normalized_email} in organization '{organization_id}'.")
    except DuplicateKeyError as error:
        raise ValueError("An account already uses this email address.") from error
    finally:
        await client.close()


def main() -> None:
    parser = argparse.ArgumentParser(description="Provision one portal account with a securely hashed password.")
    parser.add_argument("--portal", choices=sorted(PORTAL_ROLES), required=True)
    parser.add_argument("--email", required=True)
    parser.add_argument("--name", required=True)
    parser.add_argument("--organization-id", default="demo")
    parser.add_argument("--role")
    args = parser.parse_args()
    password = getpass.getpass("Password (minimum 8 characters): ")
    confirmation = getpass.getpass("Confirm password: ")
    if password != confirmation:
        parser.error("Passwords do not match.")
    asyncio.run(
        provision_user(
            args.portal,
            args.email,
            args.name,
            password,
            args.organization_id,
            args.role,
        )
    )


if __name__ == "__main__":
    main()
