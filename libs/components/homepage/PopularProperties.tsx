import React, { useState } from "react";
import { Stack, Box } from "@mui/material";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import PopularPropertyCard from "./PopularPropertyCard";

const PopularProperties = ({ initialInput = [1, 2, 3, 4, 5, 6, 7] }: any) => {
  const [popularProperties, setPopularProperties] =
    useState<number[]>(initialInput);

  return (
    <Stack className={"popular-properties"}>
      <Stack className={"container"}>
        <Stack className={"info-box"}>
          <Box component={"div"} className={"left"}>
            <span>Popular Properties</span>
            <p>Popularity is based on views</p>
          </Box>
          <Box component={"div"} className={"right"}>
            <Link href={"/property"} className={"more-box"}>
              <span>See All Categories</span>
              <img src="/img/icons/rightup.svg" alt="" />
            </Link>
          </Box>
        </Stack>
        <Stack className={"card-box"}>
          <Swiper
            className={"popular-property-swiper"}
            slidesPerView={"auto"}
            spaceBetween={35}
          >
            {popularProperties.map((property, index) => {
              return (
                <SwiperSlide className={"popular-property-slide"} key={index}>
                  <PopularPropertyCard />
                </SwiperSlide>
              );
            })}
          </Swiper>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default PopularProperties;
