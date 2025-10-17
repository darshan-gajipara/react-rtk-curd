import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

//create action
export const createUser = createAsyncThunk("createUSer", async (data, { rejectWithValue }) => {

    const response = await fetch("https://67a30a4b409de5ed525725e1.mockapi.io/curd", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    })

    try {
        const result = await response.json();
        return result
    } catch (error) {
        return rejectWithValue(error)
    }

})

// action
export const showUser = createAsyncThunk("showUsers", async (data, { rejectWithValue }) => {
    const response = await fetch("https://67a30a4b409de5ed525725e1.mockapi.io/curd")
    try {
        const result = await response.json();
        return result;
    } catch (error) {
        return rejectWithValue(error)
    }
})

//delete action
export const deleteUser = createAsyncThunk("deleteUser", async (id, { rejectWithValue }) => {
    const response = await fetch(`https://67a30a4b409de5ed525725e1.mockapi.io/curd/${id}`, {
        method: "DELETE"
    })
    try {
        const result = await response.json();
        return result;
    } catch (error) {
        return rejectWithValue(error)
    }
})

//update action
export const updateUser = createAsyncThunk("updateUser", async (data, { rejectWithValue }) => {
    console.log("and data", data)
    const response = await fetch(`https://67a30a4b409de5ed525725e1.mockapi.io/curd/${data.id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    })

    try {
        const result = await response.json();
        return result
    } catch (error) {
        return rejectWithValue(error)
    }

})

export const userDetails = createSlice({
    name: "userDetail",
    initialState: {
        users: [],
        loading: false,
        error: null,
        searchData: [],
        test: []
    },
    reducers: {
        searchUser: (state, action) => {
            state.searchData = action.payload
        },
        getTest: (state, action) => {
            state.test = action.payload.data
        },
        addTest: (state, action) => {
            state.test.push(action.payload)
        },
        deleteTest: (state, action) => {
            state.test = state.test.filter((ele) => ele.id !== action.payload)
        },
        updateTest: (state, action) => {
            var editData = state.test.find((ele) => ele.id === action.payload.id)
            if (editData) {
                editData = action.payload
            }
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(createUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createUser.fulfilled, (state, action) => {
                state.loading = false;
                state.users.push(action.payload);
            })
            .addCase(createUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload.message;
            })

            .addCase(showUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(showUser.fulfilled, (state, action) => {
                state.loading = false;
                state.users = action.payload;
            })
            .addCase(showUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload.message;
            })

            .addCase(deleteUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteUser.fulfilled, (state, action) => {
                state.loading = false;
                const { id } = action.payload;
                if (id) {
                    state.users = state.users.filter((ele) => ele.id !== id)
                }
                console.log("delete", action.payload)
            })
            .addCase(deleteUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload.message;
            })

            .addCase(updateUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateUser.fulfilled, (state, action) => {
                state.loading = false;
                state.users = state.users.map((ele) => (
                    ele.id === action.payload.id ? action.payload : ele
                ))
            })
            .addCase(updateUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload.message;
            })
    },

})

export default userDetails.reducer;
export const { searchUser, getTest, addTest, deleteTest, updateTest } = userDetails.actions;




//RTK-Quary
export const studentApi = createApi({
    baseQuery: fetchBaseQuery({
        baseUrl: "https://67a30a4b409de5ed525725e1.mockapi.io"
    }),
    tagTypes: ['Student'],

    endpoints: (builder) => ({
        getStudents: builder.query({
            query: () => "/rtk-curd",
            providesTags: ['Student']
        }),
        getStudent: builder.query({
            query: (id) => `/rtk-curd/${id}`,
            providesTags: ['Student']
        }),
        addStudent: builder.mutation({
            query: (student) => ({
                url: "/rtk-curd",
                method: "POST",
                body: student
            }),
            invalidatesTags: ['Student']
        }),
        deleteStudent: builder.mutation({
            query: (id) => ({
                url: `/rtk-curd/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ['Student']
        }),
        updateStudent: builder.mutation({
            query: ({ id, ...student }) => ({
                url: `/rtk-curd/${id}`,
                method: "PUT",
                body: student
            }),
            invalidatesTags: ['Student']
        }),

    })
})

export const { useGetStudentsQuery, useAddStudentMutation, useDeleteStudentMutation, useGetStudentQuery, useUpdateStudentMutation } = studentApi