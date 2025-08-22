import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import fetchAdapter from "@vespaiach/axios-fetch-adapter";
import { axiosInstance } from "../axios/axiosInstance";
import type { RecordCreateDto } from "../pages/RecordsPage/interfaces/RecordCreateDto";

interface InitialState {
  records: any[];
  filteredRecords: any[];
  isLoading: boolean;
  error: null | string;
}

const initialState: InitialState = {
  records: [],
  filteredRecords: [],
  isLoading: true,
  error: null,
};

export const fetchRecords = createAsyncThunk(
  "records/fetchRecords",
  async (_, { getState }) => {
    try {
      // @ts-ignore
      const projectId = getState().projects.currentProject;
      if (!projectId) {
        alert("Выберите проект");
        return null;
      }
      const response = await axiosInstance.get(
        `/api/project/${projectId}/records`,
      );
      console.log(response.data.error);
      return response.data;
    } catch (ex) {
      console.log(ex);
      // @ts-ignore
      console.log(ex.data.error);
      return ex;
    }
  },
);

export const addNewRecord = createAsyncThunk<void, RecordCreateDto>(
  "records/addNewRecord",
  async (newRecord: RecordCreateDto, thunkAPI) => {
    // @ts-ignore
    const templateId = thunkAPI.getState()?.recordTemplates.currentRecordTemplate.id;
    // @ts-ignore
    const projectId = thunkAPI.getState()?.projects.currentProject;

    if (!templateId || !projectId) {
      alert("Выбирите проект и шаблон");
      return null;
    }

    const axiosInstanceSecond = axios.create({
      adapter: fetchAdapter,
      baseURL: process.env.REACT_APP_BACKEND_URL,
    });

    axiosInstanceSecond.interceptors.request.use((request) => {
      const token = localStorage.getItem("token");
      if (token) {
        // @ts-ignore
        request.headers.Authorization = `Bearer ${token}`;
      }
      return request;
    });

    const formData = new FormData();

    formData.append("templateId", templateId);
    formData.append("projectId", projectId);

    if (newRecord.files) {
      newRecord.files.forEach((file) => {
        formData.append("files", file);
      });
    }

    // eslint-disable-next-line no-restricted-syntax
    for (const key in newRecord) {

      if (
        key !== "listFields" &&
        key !== "files" &&
        key !== "annotation" &&
        key !== "fields" &&
          // @ts-ignore
        newRecord[key] !== null
      ) {
        // @ts-ignore
        formData.append(key, newRecord[key]);
      }
    }

    // Обработка поля fields
    if (newRecord.fields) {
      formData.append("fields", JSON.stringify(newRecord.fields));
    }

    if (newRecord.listFields) {
      formData.append("listFields", JSON.stringify(newRecord.listFields));
    }

    if (newRecord.annotation) {
      formData.append(
        "annotations.look",
        JSON.stringify([
          `${newRecord.annotation.look[0]}`,
          `${newRecord.annotation.look[1]}`,
          `${newRecord.annotation.look[2]}`,
        ]),
      );
      formData.append(
        "annotations.eye",
        JSON.stringify([
          `${newRecord.annotation.eye[0]}`,
          `${newRecord.annotation.eye[1]}`,
          `${newRecord.annotation.eye[2]}`,
        ]),
      );
      formData.append(
        "annotations.up",
        JSON.stringify([
          `${newRecord.annotation.up[0]}`,
          `${newRecord.annotation.up[1]}`,
          `${newRecord.annotation.up[2]}`,
        ]),
      );
      formData.append(
        "annotations.worldPos",
        JSON.stringify([
          `${newRecord.annotation.worldPos[0]}`,
          `${newRecord.annotation.worldPos[1]}`,
          `${newRecord.annotation.worldPos[2]}`,
        ]),
      );
      formData.append(
        "annotations.values",
        JSON.stringify(newRecord.annotation.values),
      );
    }

    const response = await axiosInstanceSecond.post("api/record", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    thunkAPI.dispatch(fetchRecords());
    return response.data;
  },
);

export const editRecord = createAsyncThunk(
  "records/editRecord",
  async (editableRec: RecordCreateDto, thunkAPI) => {
    // @ts-ignore
    const projectId = thunkAPI.getState()?.projects.currentProject;

    if (!projectId) {
      alert("Выбирите проект и шаблон");
      return null;
    }

    const axiosInstanceSecond = axios.create({
      adapter: fetchAdapter,
      baseURL: process.env.REACT_APP_BACKEND_URL,
    });

    axiosInstanceSecond.interceptors.request.use((request) => {
      const token = localStorage.getItem("token");
      if (token) {
        // @ts-ignore
        request.headers.Authorization = `Bearer ${token}`;
      }
      return request;
    });

    const formData = new FormData();

    formData.append("projectId", projectId);

    if (editableRec.files) {
      editableRec.files.forEach((file) => {
        formData.append("files", file);
      });
    }

    // eslint-disable-next-line no-restricted-syntax
    for (const key in editableRec) {

      if (
        key !== "files" &&
        key !== "annotation" &&
          key !== "fields" &&
          key !== "listFields" &&
          // @ts-ignore
        editableRec[key] !== null
      ) {
        // @ts-ignore
        formData.append(key, editableRec[key]);
      }
    }

      // Обработка поля fields
      if (editableRec.fields) {
          formData.append("fields", JSON.stringify(editableRec.fields));
      }

      if (editableRec.listFields) {
          formData.append("listFields", JSON.stringify(editableRec.listFields));
      }

    if (editableRec.annotation) {
      formData.append(
        "annotations.look",
        JSON.stringify([
          `${editableRec.annotation.look[0]}`,
          `${editableRec.annotation.look[1]}`,
          `${editableRec.annotation.look[2]}`,
        ]),
      );
      formData.append(
        "annotations.eye",
        JSON.stringify([
          `${editableRec.annotation.eye[0]}`,
          `${editableRec.annotation.eye[1]}`,
          `${editableRec.annotation.eye[2]}`,
        ]),
      );
      formData.append(
        "annotations.up",
        JSON.stringify([
          `${editableRec.annotation.up[0]}`,
          `${editableRec.annotation.up[1]}`,
          `${editableRec.annotation.up[2]}`,
        ]),
      );
      formData.append(
        "annotations.worldPos",
        JSON.stringify([
          `${editableRec.annotation.worldPos[0]}`,
          `${editableRec.annotation.worldPos[1]}`,
          `${editableRec.annotation.worldPos[2]}`,
        ]),
      );
      formData.append(
        "annotations.values",
        JSON.stringify(editableRec.annotation.values),
      );
    }

    const response = await axiosInstanceSecond.put("api/record", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    thunkAPI.dispatch(fetchRecords());
    return response.data;
  },
);

export const deleteRecord = createAsyncThunk(
  "records/deleteRecord",
  async (id, thunkAPI) => {
    await axiosInstance
      .delete("api/record", {
        params: {
          recordId: id,
        },
      })
      .then(() => thunkAPI.dispatch(fetchRecords()));
  },
);

export const recordsSlice = createSlice({
  name: "records",
  initialState,
  reducers: {
    searchRecordsByName: (state, action) => {
      state.records = state.filteredRecords.filter((record) =>
        record.name.toLowerCase().includes(action.payload.toLowerCase().trim()),
      );
    },
    sortRecordsByNameAsc: (state) => {
      state.records = state.records.sort((a, b) => (a.name < b.name ? -1 : 1));
    },
    sortRecordsByNameDesc: (state) => {
      state.records = state.records.sort((a, b) => (a.name > b.name ? -1 : 1));
    },
    sortRecordsByDateAsc: (state) => {
      state.records = state.records.sort((a, b) =>
        new Date(a.createdAt) > new Date(b.createdAt) ? -1 : 1,
      );
    },
    sortRecordsByDateDesc: (state) => {
      state.records = state.records.sort((a, b) =>
        new Date(a.createdAt) < new Date(b.createdAt) ? -1 : 1,
      );
    },
  },
  extraReducers(builder) {
    builder.addCase(fetchRecords.fulfilled, (state, action) => {
      state.isLoading = false;
      state.records = action.payload;
      state.filteredRecords = action.payload;
    });
  },
});

export const {
  searchRecordsByName,
  sortRecordsByNameAsc,
  sortRecordsByNameDesc,
  sortRecordsByDateAsc,
  sortRecordsByDateDesc,
} = recordsSlice.actions;

export const selectAllRecords = (state: any) => state.records.records;

export default recordsSlice.reducer;
