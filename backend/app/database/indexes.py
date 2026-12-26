from pymongo import ASCENDING, DESCENDING, IndexModel

from app.database.collections import COLLECTIONS

INDEXES: dict[str, list[IndexModel]] = {
    "users": [
        IndexModel(
            [("email_normalized", ASCENDING)],
            unique=True,
            name="uq_users_email",
            partialFilterExpression={"email_normalized": {"$type": "string"}},
        ),
        IndexModel([("organization_id", ASCENDING), ("role", ASCENDING)], name="ix_users_org_role"),
    ],
    "companies": [
        IndexModel([("slug", ASCENDING)], unique=True, name="uq_companies_slug"),
    ],
    "departments": [
        IndexModel(
            [("organization_id", ASCENDING), ("name_normalized", ASCENDING)],
            unique=True,
            name="uq_departments_org_name",
        ),
    ],
    "roles": [
        IndexModel(
            [("organization_id", ASCENDING), ("name", ASCENDING)],
            unique=True,
            name="uq_roles_org_name",
        ),
    ],
    "permissions": [
        IndexModel([("key", ASCENDING)], unique=True, name="uq_permissions_key"),
    ],
    "user_sessions": [
        IndexModel([("token_hash", ASCENDING)], unique=True, name="uq_sessions_token_hash"),
        IndexModel([("user_id", ASCENDING), ("revoked_at", ASCENDING)], name="ix_sessions_user_revoked"),
        IndexModel([("expires_at", ASCENDING)], expireAfterSeconds=0, name="ttl_sessions_expiry"),
    ],
    "invitations": [
        IndexModel([("token_hash", ASCENDING)], unique=True, name="uq_invitations_token_hash"),
        IndexModel([("expires_at", ASCENDING)], expireAfterSeconds=0, name="ttl_invitations_expiry"),
    ],
    "audit_logs": [
        IndexModel([("organization_id", ASCENDING), ("created_at", DESCENDING)], name="ix_audit_org_created"),
        IndexModel([("actor_user_id", ASCENDING), ("created_at", DESCENDING)], name="ix_audit_actor_created"),
    ],
    "client_contacts": [
        IndexModel(
            [("organization_id", ASCENDING), ("email_normalized", ASCENDING)],
            unique=True,
            name="uq_client_contacts_org_email",
            partialFilterExpression={"email_normalized": {"$type": "string"}},
        ),
    ],
    "projects": [
        IndexModel(
            [("organization_id", ASCENDING), ("status", ASCENDING), ("updated_at", DESCENDING)],
            name="ix_projects_org_status_updated",
        ),
        IndexModel([("client_id", ASCENDING), ("created_at", DESCENDING)], name="ix_projects_client_created"),
    ],
    "project_members": [
        IndexModel([("project_id", ASCENDING), ("user_id", ASCENDING)], unique=True, name="uq_project_member"),
    ],
    "milestones": [
        IndexModel([("project_id", ASCENDING), ("sort_order", ASCENDING)], name="ix_milestones_project_order"),
    ],
    "tasks": [
        IndexModel(
            [("organization_id", ASCENDING), ("project_id", ASCENDING), ("status", ASCENDING)],
            name="ix_tasks_org_project_status",
        ),
        IndexModel([("assigned_user_id", ASCENDING), ("status", ASCENDING)], name="ix_tasks_assignee_status"),
    ],
    "job_seekers": [
        IndexModel(
            [("email_normalized", ASCENDING)],
            unique=True,
            name="uq_job_seekers_email",
            partialFilterExpression={"email_normalized": {"$type": "string"}},
        ),
    ],
    "job_postings": [
        IndexModel([("status", ASCENDING), ("created_at", DESCENDING)], name="ix_jobs_status_created"),
        IndexModel([("department_id", ASCENDING), ("status", ASCENDING)], name="ix_jobs_department_status"),
    ],
    "job_applications": [
        IndexModel([("job_id", ASCENDING), ("candidate_id", ASCENDING)], unique=True, name="uq_job_candidate"),
        IndexModel([("candidate_id", ASCENDING), ("status", ASCENDING)], name="ix_applications_candidate_status"),
    ],
    "invoices": [
        IndexModel(
            [("organization_id", ASCENDING), ("status", ASCENDING), ("due_date", ASCENDING)],
            name="ix_invoices_org_status_due",
        ),
        IndexModel([("client_id", ASCENDING), ("created_at", DESCENDING)], name="ix_invoices_client_created"),
    ],
    "payments": [
        IndexModel([("invoice_id", ASCENDING), ("created_at", DESCENDING)], name="ix_payments_invoice_created"),
    ],
    "support_tickets": [
        IndexModel(
            [("organization_id", ASCENDING), ("status", ASCENDING), ("updated_at", DESCENDING)],
            name="ix_tickets_org_status_updated",
        ),
    ],
    "notifications": [
        IndexModel([("user_id", ASCENDING), ("read_at", ASCENDING), ("created_at", DESCENDING)], name="ix_notifications_user_read"),
    ],
    "documents": [
        IndexModel([("organization_id", ASCENDING), ("owner_id", ASCENDING), ("created_at", DESCENDING)], name="ix_documents_owner"),
    ],
    "portal_records": [
        IndexModel(
            [
                ("organization_id", ASCENDING),
                ("portal", ASCENDING),
                ("owner_id", ASCENDING),
                ("collection_name", ASCENDING),
                ("record_key", ASCENDING),
            ],
            unique=True,
            name="uq_portal_record_owner_key",
        ),
    ],
    "contact_messages": [
        IndexModel([("email_normalized", ASCENDING), ("created_at", DESCENDING)], name="ix_contact_messages_email_created"),
    ],
    "activity_logs": [
        IndexModel([("organization_id", ASCENDING), ("created_at", DESCENDING)], name="ix_activity_org_created"),
    ],
    "demo_fixtures": [
        IndexModel([("source", ASCENDING)], unique=True, name="uq_demo_fixtures_source"),
        IndexModel([("organization_id", ASCENDING), ("updated_at", DESCENDING)], name="ix_demo_fixtures_org_updated"),
    ],
}

for collection_name in COLLECTIONS:
    indexes = INDEXES.setdefault(
        collection_name,
        [IndexModel([("organization_id", ASCENDING), ("created_at", DESCENDING)], name=f"ix_{collection_name}_org_created")],
    )
    indexes.append(
        IndexModel(
            [("seed_key", ASCENDING)],
            unique=True,
            name=f"uq_{collection_name}_seed_key",
            partialFilterExpression={"seed_key": {"$type": "string"}},
        )
    )
