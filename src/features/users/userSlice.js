import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchUsersApi } from "./userService";

export const fetchUsers = createAsyncThunk("users/fetchUsers", async(_, thunkAPI) => {
    try{
        return await fetchUsersApi();
    } catch(error){
        return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
});

const initialState = {
    data: [],
    loading: false,
    error: null,
}

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchUsers.pending, (state) => {
            state.loading = true;
        });

        builder.addCase(fetchUsers.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload;
        });

        builder.addCase(fetchUsers.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });
    }

});

export default userSlice.reducer;