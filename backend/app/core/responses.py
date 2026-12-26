def success(message: str, data: object, meta: dict | None = None) -> dict:
    return {"success": True, "message": message, "data": data, "meta": meta}
