export interface IRecordAnnotation {
  modelId: number;
  worldPos: number[];
  eye: number[];
  look: number[];
  up: number[];
  occludable: boolean;
  labelShown: boolean;
  values: {
    glyph: string;
    markerBGColor: string;
  };
}

export interface RecordCreateDto {
  name: string;
  description: string;
  executor: string;
  isInArchive: boolean;
  status: number;
  priority: number;
  projectId: number;
  templateId: number | undefined;
  annotation?: IRecordAnnotation;
  modelId?: number;
  childRecords: any[];
  fields: any[];
  listFields: any[];
  lists: string[];
  items: any[];
  files: File[];
}
