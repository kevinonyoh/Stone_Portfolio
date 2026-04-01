import { createSlice } from "@reduxjs/toolkit";

const textSlice = createSlice({
  name: "text",
  initialState: {
    value: "All",
  },
  reducers: {
    setText: (state, action) => {
      state.value = action.payload;
    },
    clearText: (state) => {
      state.value = "";
    },
  },
});

export const { setText, clearText } = textSlice.actions;
export default textSlice.reducer;

/*VITE_EMAILJS_SERVICE_ID = service_5tvcuti
VITE_EMAILJS_TEMPLATE_ID = template_d9jii7g
VITE_PUBLIC_KEY_ID = 8-VLY7i8I7QfiinZ7
VITE_API_URL=https://api.visarocraft.com/api/v1
VITE_API_URL_II = https://api.visarocraft.com

 */