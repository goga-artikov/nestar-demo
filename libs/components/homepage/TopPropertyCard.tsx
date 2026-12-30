import React from "react";
import { Stack, Box, Divider, Typography } from "@mui/material";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import FavoriteIcon from "@mui/icons-material/Favorite";

const TopPropertyCard = () => {
  return (
    <Stack className={"top-card-box"}>
      <Box
        component={"div"}
        className={"card-img"}
        style={{ backgroundImage: `url(/img/banner/types/villa.webp)` }}
      >
        <div className={"price"}>$350000</div>
      </Box>
      <Box component={"div"} className={"info"}>
        <strong className={"title"}>Jeju Ocean Villa</strong>
        <p className={"desc"}>Private pool and garden</p>
        <div className={"options"}>
          <div>
            <img src="/img/icons/bed.svg" alt="" />
            <span>4 bed</span>
          </div>
          <div>
            <img src="/img/icons/room.svg" alt="" />
            <span>8 rooms</span>
          </div>
          <div>
            <img src="/img/icons/expand.svg" alt="" />
            <span>300 m2</span>
          </div>
        </div>
        <Divider />
        <div className={"bott"}>
          <p>Rent</p>
          <div className={"view-like-box"}>
            <RemoveRedEyeIcon className={"view-icon"} />
            <Typography className={"view-cnt"}>150</Typography>
            <FavoriteIcon className={"like-icon"} />
            <Typography className={"view-cnt"}>320</Typography>
          </div>
        </div>
      </Box>
    </Stack>
  );
};

export default TopPropertyCard;
