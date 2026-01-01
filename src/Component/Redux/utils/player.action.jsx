import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInterceptor from "./axiosInterceptor";
import axios from "axios";

// export const getPlayer = createAsyncThunk("getPlayer", async () => {
//   try {

//     const response = await axiosInterceptor.get("/player_list?cat_id=1");
//     console.log("API response", response.data);
//     return response.data;
//   } catch (error) {
//     throw error;
//   }
// });

export const getPlayer = createAsyncThunk("get-player", async (cat_ids) => {
  try {
    if (Array.isArray(cat_ids)) {
      const responses = await Promise.all(
        cat_ids.map((id) => axiosInterceptor.get(`/player_list?cat_id=${id}`))
      );
      return responses.map((res) => res.data).flat();
    }
    const response = await axiosInterceptor.get(
      `/player_list?cat_id=${cat_ids}`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
});

// useEffect(() => {
//         Promise.all([
//             dispatch(getPlayer(1)),
//             dispatch(getPlayer(2)),
//             dispatch(getPlayer(3))
//         ])
//             .then((responses) => {
//                 const players = responses.flatMap(r => r.payload);
//                 console.log(players);
//                 setRaider(players);
//             })
//             .catch((err) => {
//                 console.log(err);
//             });
//     }, [dispatch]);

export const singlePlayer = createAsyncThunk("get-single", async (id) => {
  try {
    const response = await axiosInterceptor.get(`/single_player?id=${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
});
