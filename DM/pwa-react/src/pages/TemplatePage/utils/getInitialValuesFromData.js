export const getInitialValuesFromData = (template) => {
  return {
    id: template.id ?? "",
    name: template.name ?? "",
    projectId: template.projectId ?? "",
    // Todo: change createdById and updatedById
    createdById: template.createdById ?? 1,
    updatedById: template.updatedById ?? 1,
    fields: template.fields ?? [],
    listFields: template.listFields ?? [],
  };
};
