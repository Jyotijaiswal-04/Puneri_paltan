import { createSlice } from "@reduxjs/toolkit";
import { getPlayer } from "../utils/player.action";

const initialState = {
  data: [],
  error: " ",
  message: " ",
  status: "idle",
};

const playerSlice = createSlice({
  name: "player",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(getPlayer.pending, (state) => {
        (state.status = "Player fetching pending"),
          (state.message = ""),
          (state.error = "");
      })
      .addCase(getPlayer.fulfilled, (state, action) => {
        (state.status = "Player fetching successfully"),
          (state.data = action.payload);
      })
      .addCase(getPlayer.rejected, (state) => {
        (state.status = "Category fetching unsuccessfully"),
          (state.message = " Category fetching unsccessfully");
      });
  },
});

export const playerAction = playerSlice.actions;
const playerReducer = playerSlice.reducer;
export default playerReducer;
