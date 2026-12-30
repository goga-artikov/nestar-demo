import React from "react";
import { Stack, Box, Divider, Typography } from "@mui/material";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import FavoriteIcon from "@mui/icons-material/Favorite";

const TrendPropertyCard = () => {
  return (
    <Stack className={"trend-card-box"}>
      <Box
        component={"div"}
        className={"card-img"}
        style={{ backgroundImage: `url(/img/banner/types/house.webp)` }}
      >
        <div className={"price"}>$10</div>
      </Box>
      <Box component={"div"} className={"info"}>
        <strong className={"title"}>Kingston Buildings</strong>
        <p className={"desc"}>no description</p>
        <div className={"options"}>
          <div>
            <img src="/img/icons/bed.svg" alt="" />
            <span>2 bed</span>
          </div>
          <div>
            <img src="/img/icons/room.svg" alt="" />
            <span>5 rooms</span>
          </div>
          <div>
            <img src="/img/icons/expand.svg" alt="" />
            <span>150 m2</span>
          </div>
        </div>
        <Divider />
        <div className={"bott"}>
          <p>Rent</p>
          <div className={"view-like-box"}>
            <RemoveRedEyeIcon className={"view-icon"} />
            <Typography className={"view-cnt"}>100</Typography>
            <FavoriteIcon className={"like-icon"} />
            <Typography className={"view-cnt"}>100</Typography>
          </div>
        </div>
      </Box>
    </Stack>
  );
};

export default TrendPropertyCard;
