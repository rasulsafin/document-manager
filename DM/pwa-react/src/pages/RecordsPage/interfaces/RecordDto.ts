// import { array } from "yup";
//
// enum RecordStatus {
//   InProgress = 1,
//   NotDefined = 2,
//   Open = 3,
//   Ready = 4,
//   Moved = 5,
//   Closed,
// }
//
// enum RecordPriority {
//   Low = 1,
//   Medium = 2,
//   High = 3,
// }

export interface RecordDto {
  name: string;
  description: string;
  status: number;
  priority: number;
  executor: string;
  isInArchive: boolean;
  projectId: number;
  templateId: number;
  fields: string[];
  listFields: string[];
  items: any[];
  files: File[];
}
