import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { axiosInstance } from "../axios/axiosInstance";

const initialState = {
  documents: [],
  filteredDocuments: [],
  isLoading: true,
  error: null,
};

export const fetchDocuments = createAsyncThunk(
  "documents/fetchDocuments",
  async () => {
    try {
      const response = await axiosInstance.get("api/document");
      return response.data;
    } catch (error) {
      if (error.response.status === 403) {
        // eslint-disable-next-line no-alert
        alert("Данный пользователь не имеет прав к данному действию.");
      }
      throw new Error("Вы не имеете достаточно прав для загрузки этого файла.");
    }
  },
);

export const addNewDocument = createAsyncThunk(
  "documents/addNewDocument",
  async (newDocument, thunkAPI) => {
    const response = await axiosInstance.post("api/document", newDocument);
    thunkAPI.dispatch(fetchDocuments());
    return response.data;
  },
);

export const editDocument = createAsyncThunk(
  "documents/editDocument",
  async (editableDocument) => {
    const response = await axiosInstance.put("api/document", editableDocument);
    return response.data;
  },
);

export const deleteDocument = createAsyncThunk(
  "documents/deleteDocument",
  async (documentId) => {
    await axiosInstance
      .delete("api/document", {
        params: {
          documentId,
        },
      })
      .then(() => console.log("Delete successfully"));
  },
);

export const documentsSlice = createSlice({
  name: "documents",
  initialState,
  reducers: {
    searchDocumentsByName: (state, action) => {
      state.documents = state.filteredDocuments.filter((document) =>
        document.name
          .toLowerCase()
          .includes(action.payload.toLowerCase().trim()),
      );
    },
    sortDocumentsByNameAsc: (state) => {
      state.documents = state.documents.sort((a, b) =>
        a.name < b.name ? -1 : 1,
      );
    },
    sortDocumentsByNameDesc: (state) => {
      state.documents = state.documents.sort((a, b) =>
        b.name < a.name ? -1 : 1,
      );
    },
    sortDocumentsByDateAsc: (state) => {
      state.documents = state.documents.sort((a, b) =>
        new Date(a.createdAt) < new Date(b.createdAt) ? -1 : 1,
      );
    },
    sortDocumentsByDateDesc: (state) => {
      state.documents = state.documents.sort((a, b) =>
        new Date(b.createdAt) < new Date(a.createdAt) ? -1 : 1,
      );
    },
    filteringDocuments: (state, action) => {
      state.documents = state.filteredDocuments.filter((document) =>
        Object.keys(action.payload).every(
          (key) => document[key] === action.payload[key],
        ),
      );
    },
  },
  extraReducers(builder) {
    builder.addCase(fetchDocuments.fulfilled, (state, action) => {
      state.isLoading = false;
      state.documents = action.payload;
      state.filteredDocuments = action.payload;
    });
  },
});

export const {
  searchDocumentsByName,
  sortDocumentsByNameAsc,
  sortDocumentsByNameDesc,
  sortDocumentsByDateAsc,
  sortDocumentsByDateDesc,
  filteringDocuments,
} = documentsSlice.actions;

export const selectAllDocuments = (state) => state.documents.documents;

export default documentsSlice.reducer;
