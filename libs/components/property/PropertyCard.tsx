import React from "react";
import { Stack, Box, Typography } from "@mui/material";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import FavoriteIcon from "@mui/icons-material/Favorite";
import Link from "next/link";

const PropertyCard = () => {
  return (
    <Stack className={"card-config"}>
      <Stack className={"top"}>
        <Link href={"/property/detail"}>
          <img src="/img/banner/header1.svg" alt="" />
        </Link>
        <Box component={"div"} className={"top-badge"}>
          <img src="/img/icons/electricity.svg" alt="" />
          <Typography>TOP</Typography>
        </Box>
        <Box component={"div"} className={"price-box"}>
          <Typography>$250000</Typography>
        </Box>
      </Stack>
      <Stack className={"bottom"}>
        <Stack className={"name-address"}>
          <Link href={"/property/detail"}>
            <Typography className={"name"}>Kingstone Apartments</Typography>
          </Link>
          <Typography className={"address"}>
            Busan, City Center 200 - 5
          </Typography>
        </Stack>
        <Stack className={"options"}>
          <Stack className={"option"}>
            <img src="/img/icons/bed.svg" alt="" />
            <Typography>2 bed</Typography>
          </Stack>
          <Stack className={"option"}>
            <img src="/img/icons/room.svg" alt="" />
            <Typography>7 room</Typography>
          </Stack>
          <Stack className={"option"}>
            <img src="/img/icons/expand.svg" alt="" />
            <Typography>170 m2</Typography>
          </Stack>
        </Stack>
        <Stack className={"type-buttons"}>
          <Stack className={"type"}>
            <Typography>Rent</Typography>
            <Typography>Barter</Typography>
          </Stack>
          <Stack className={"buttons"}>
            <RemoveRedEyeIcon className={"view-icon"} />
            <Typography>100</Typography>
            <FavoriteIcon color={"primary"} />
            <Typography>20</Typography>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default PropertyCard;
