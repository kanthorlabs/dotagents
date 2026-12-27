PERMISSIONS = {
    "teacher": {"view_class", "export_class_report", "edit_assignment"},
    "support": {"view_class"},
    "viewer": {"view_class"},
}


def can(role, permission):
    return permission in PERMISSIONS.get(role, set())
