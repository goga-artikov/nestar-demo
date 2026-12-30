import React from "react";
import { Stack, Box, Divider, Typography } from "@mui/material";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import FavoriteIcon from "@mui/icons-material/Favorite";

const PopularPropertyCard = () => {
  return (
    <Stack className={"popular-card-box"}>
      <Box
        component={"div"}
        className={"card-img"}
        style={{ backgroundImage: `url(/img/banner/types/apartment.webp)` }}
      >
        <div className={"status"}>
          <img src="/img/icons/electricity.svg" alt="" />
          <span>TOP</span>
        </div>
        <div className={"price"}>$520000</div>
      </Box>
      <Box component={"div"} className={"info"}>
        <strong className={"title"}>Busan City Hall Apartments</strong>
        <p className={"desc"}>Good wills</p>
        <div className={"options"}>
          <div>
            <img src="/img/icons/bed.svg" alt="" />
            <span>3 bed</span>
          </div>
          <div>
            <img src="/img/icons/room.svg" alt="" />
            <span>7 rooms</span>
          </div>
          <div>
            <img src="/img/icons/expand.svg" alt="" />
            <span>220 m2</span>
          </div>
        </div>
        <Divider />
        <div className={"bott"}>
          <p>Rent</p>
          <div className={"view-like-box"}>
            <RemoveRedEyeIcon className={"view-icon"} />
            <Typography className={"view-cnt"}>50</Typography>
            <FavoriteIcon className={"like-icon"} />
            <Typography className={"view-cnt"}>250</Typography>
          </div>
        </div>
      </Box>
    </Stack>
  );
};

export default PopularPropertyCard;
