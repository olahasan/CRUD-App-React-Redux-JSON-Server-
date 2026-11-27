import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = { recordes: [], loading: false, error: false, record:null }

//fetch posts
export const fetchPosts = createAsyncThunk('posts/fetchPosts', async(_,thunkAPI)=>{
    const {rejectWithValue} = thunkAPI;
    try{
        const res = await fetch('http://localhost:5000/posts');
        const data = await res.json();
        return data;

    }catch(error){
        console.log(error);
        return rejectWithValue(error.message);
    }
});

//fetch post
export const fetchPost = createAsyncThunk('posts/fetchPost', async(id,thunkAPI)=>{
    const {rejectWithValue} = thunkAPI;
    try{
        const res = await fetch(`http://localhost:5000/posts/${id}`);
        const data = await res.json();
        return data;
    } catch (error) {
        console.log(error);
        return rejectWithValue(error.message);
    }
});

//delete post
export const deletePost = createAsyncThunk('posts/deletePost', async(id,thunkAPI)=>{
    const {rejectWithValue} = thunkAPI;
    try{
        await fetch(`http://localhost:5000/posts/${id}`,{method: 'DELETE'});
        return id;
    }catch(error){
        console.log(error);
        return rejectWithValue(error.message);
    }
});

//insert post
export const insertPost = createAsyncThunk('posts/insertPost', async(item,thunkAPI)=>{
    const {rejectWithValue , getState} = thunkAPI;

    const {auth} = getState();
    // console.log(auth);
    item.userId = auth.id;

    try{
        const res = await fetch(`http://localhost:5000/posts`,{method: 'POST', body: JSON.stringify(item) , headers: {'Content-Type': 'application/json; charset=UTF-8'}});
        const data = await res.json();
        return data;
    }catch(error){
        console.log(error);
        return rejectWithValue(error.message)
    }
});

// edit post
export const editPost = createAsyncThunk('posts/editPost', async(item,thunk)=>{
    const { rejectWithValue } = thunk;
    try{
        const res = await fetch(`http://localhost:5000/posts/${item.id}`,{method: 'PATCH', body: JSON.stringify(item) , headers: {'Content-Type': 'application/json; charset=UTF-8'}});
        const data = await res.json();
        return data;
    }catch(error){
        console.log(error);
        return rejectWithValue(error.message)
    }
});

 const postSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {
        cleanRcord:(state, action)=>{
            state.record = null;
        }
    },
    extraReducers:{

         //fetch post get
         [fetchPost.pending]:(state, action)=>{
            state.loading = true;
            state.error = null;
            // state.record = null;
            console.log(action);
        },
        [fetchPost.fulfilled]:(state, action)=>{
            state.loading = false;
            state.record = action.payload;
            console.log(action);
            console.log(action.payload);
        },
        [fetchPost.rejected]:(state, action)=>{
            state.loading = false;
            state.error = action.payload;
            console.log(action);
        },

        //fetch posts
        [fetchPosts.pending]:(state, action)=>{
            state.loading = true;
            state.error = null;
            console.log(action);
        },
        [fetchPosts.fulfilled]:(state, action)=>{
            state.loading = false;
            state.recordes = action.payload;
            // state.recordes.push(...action.payload);
            console.log(action);
            console.log(action.payload);
        },
        [fetchPosts.rejected]:(state, action)=>{
            state.loading = false;
            state.error = action.payload;
            console.log(action);
        },

        //insert post create
        [insertPost.pending]:(state, action)=>{
            state.loading = true;
            state.error = null;
            console.log(action);
        },
        [insertPost.fulfilled]:(state, action)=>{
            state.loading = false;
            state.recordes.push(action.payload);
            console.log(action);
            console.log(action.payload);
        },
        [insertPost.rejected]:(state, action)=>{
            state.loading = false;
            state.error = action.payload;
            console.log(action);
        },

        //delete post
        [deletePost.pending]:(state, action)=>{
            state.loading = true;
            state.error = null;
            console.log(action);
        },
        [deletePost.fulfilled]:(state, action)=>{
            state.loading = false;
            state.recordes = state.recordes.filter(el => el.id !== action.payload);
            console.log(action);
            console.log(action.payload);
        },
        [deletePost.rejected]:(state, action)=>{
            state.loading = false;
            state.error = action.payload;
            console.log(action);
        },

        //edit post
        [editPost.pending]:(state, action)=>{
            state.loading = true;
            state.error = null;
            console.log(action);
        },
        [editPost.fulfilled]:(state, action)=>{
            state.loading = false;
            state.record = action.payload;
            console.log(action);
            console.log(action.payload);
        },
        [editPost.rejected]:(state, action)=>{
            state.loading = false;
            state.error = action.payload;
            console.log(action);
        }
    },
});

export const {cleanRcord} = postSlice.actions;

export default postSlice.reducer;