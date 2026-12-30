import React, { useState } from "react";
import { Stack, Box } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import Link from "next/link";
import { Navigation } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import TopAgentCard from "./TopAgentCard";

const TopAgents = ({ initialInput = [1, 2, 3, 4, 5, 6, 7] }: any) => {
  const [topAgents, setTopAgents] = useState<number[]>(initialInput);

  return (
    <Stack className={"top-agents"}>
      <Stack className={"container"}>
        <Stack className={"info-box"}>
          <Box component={"div"} className={"left"}>
            <span>Top Agents</span>
            <p>Our Top Agents always ready to serve you</p>
          </Box>
          <Box component={"div"} className={"right"}>
            <Link href={"/agent"} className={"more-box"}>
              <span>See All Agents</span>
              <img src="/img/icons/rightup.svg" alt="" />
            </Link>
          </Box>
        </Stack>
        <Stack className={"wrapper"}>
          <Box component={"div"} className={"switch-btn swiper-agents-prev"}>
            <ArrowBackIosNewIcon />
          </Box>
          <Swiper
            className={"top-agents-swiper"}
            modules={[Navigation]}
            slidesPerView={"auto"}
            spaceBetween={25}
            navigation={{
              nextEl: ".swiper-agents-next",
              prevEl: ".swiper-agents-prev",
            }}
          >
            {topAgents.map((agent, index) => {
              return (
                <SwiperSlide className={"top-agents-slide"} key={index}>
                  <TopAgentCard />
                </SwiperSlide>
              );
            })}
          </Swiper>
          <Box component={"div"} className={"switch-btn swiper-agents-next"}>
            <ArrowForwardIosIcon />
          </Box>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default TopAgents;
