export function getPermissionTypeName(type) {
  const typeName = {
    0: "Project",
    1: "Item",
    2: "Record",
    3: "Template",
    4: "Role",
    5: "User",
    6: "Organization",
  };

  return typeName[type];
}
