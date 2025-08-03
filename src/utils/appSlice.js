import {createSlice} from "@reduxjs/toolkit"
const appSlice =createSlice({
    name:"app",
    initialState:{
        theme:localStorage.getItem("theme")||"theme1",
        isMenuOpen:true
    },
    reducers:{
        selectTheme:(state,action)=>{  
            state.theme=action.payload;
        },
        toggleMenu:(state)=>{
            state.isMenuOpen=!state.isMenuOpen
        },

    }
})

export const {selectTheme,toggleMenu}=appSlice.actions;
export default appSlice.reducer