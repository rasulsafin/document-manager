import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { axiosInstance } from "../axios/axiosInstance";

export interface IModel {
  id: number;
  name: string;
  previewLink?: string;
  modelFileData: {
    fileName: string;
    mimeType: string;
    data: string;
  };
  pinnedRecordIds: number[];
}

interface IState {
  data: IModel[];
  currentModels: IModel | null;
}

export const getModels = createAsyncThunk(
  "models/get",
  async (_, { getState }) => {
    // @ts-ignore
    const projectId = getState().projects.currentProject;
    if (!projectId) {
      alert("Выберите проект");
      return null;
    }
    const response = await axiosInstance.get(`api/project/${projectId}/models`);
    return response.data;
  },
);

export const getModelById = createAsyncThunk(
  "models/getById",
  async (id: number) => {
    const response = await axiosInstance.get(`api/model/${id}`);
    return response.data;
  },
);

export const uploadedModels = createAsyncThunk<null | void, FileList>(
  "models/upload",
  async (file: FileList, { dispatch, getState }) => {
    // @ts-ignore
    const projectId = getState()?.projects.currentProject;

    if (!projectId) {
      alert("Выбирите проект");
      return null;
    }

    const formData = new FormData();
    formData.append("formFile", file[0]);
    formData.append("projectId", projectId);
    // formData.append("projectId", getState().projects.currentProject);
    await axiosInstance.post("api/model", formData);
    dispatch(getModels());
    return null;
  },
);

export const removeModels = createAsyncThunk<void, number>(
  "models/remove",
  async (id: number, { dispatch }) => {
    await axiosInstance.delete(`api/model/${id}`);
    dispatch(getModels());
  },
);

const initialState: IState = {
  data: [],
  currentModels: null,
};

const modelsSlice = createSlice({
  name: "models",
  initialState,
  reducers: {
    selectModel: (state, action: PayloadAction<IModel>) => {
      state.currentModels = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getModels.fulfilled, (state, action) => {
      state.data = action.payload;
    });
    builder.addCase(getModelById.fulfilled, (state, action) => {
      const modelIndex = state.data.findIndex(
        (model) => model.id === action.payload.id,
      );
      if (modelIndex !== -1) {
        state.data[modelIndex] = action.payload;
        state.currentModels = state.data[modelIndex];
      }
    });
  },
});

export const { selectModel } = modelsSlice.actions;

export default modelsSlice.reducer;
