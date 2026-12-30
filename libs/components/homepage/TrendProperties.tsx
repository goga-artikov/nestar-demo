import React, { useState } from "react";
import { Stack, Box } from "@mui/material";
import WestIcon from "@mui/icons-material/West";
import EastIcon from "@mui/icons-material/East";
import { Navigation } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import TrendPropertyCard from "./TrendPropertyCard";

const TrendProperties = ({ initialInput = [1, 2, 3, 4, 5, 6, 7] }: any) => {
  const [trendProperties, setTrendProperties] =
    useState<number[]>(initialInput);

  return (
    <Stack className={"trend-properties"}>
      <Stack className={"container"}>
        <Stack className={"info-box"}>
          <Box component={"div"} className={"left"}>
            <span>Trend Properties</span>
            <p>Trend is based on likes</p>
          </Box>
          <Box component={"div"} className={"right"}>
            <div className={"pagination-box"}>
              <WestIcon className={"swiper-trend-prev"} />
              <EastIcon className={"swiper-trend-next"} />
            </div>
          </Box>
        </Stack>
        <Stack className={"card-box"}>
          <Swiper
            className={"trend-property-swiper"}
            modules={[Navigation]}
            slidesPerView={"auto"}
            spaceBetween={25}
            navigation={{
              nextEl: ".swiper-trend-next",
              prevEl: ".swiper-trend-prev",
            }}
          >
            {trendProperties.map((property, index) => {
              return (
                <SwiperSlide className={"trend-property-slide"} key={index}>
                  <TrendPropertyCard />
                </SwiperSlide>
              );
            })}
          </Swiper>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default TrendProperties;
