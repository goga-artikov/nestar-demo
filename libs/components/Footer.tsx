import {
  FacebookOutlined,
  Instagram,
  Telegram,
  Twitter,
} from "@mui/icons-material";
import { Box, Stack } from "@mui/material";

const Footer = () => {
  return (
    <Stack className={"footer-container"}>
      <Stack className={"container main"}>
        <Stack className={"left"}>
          <Box component={"div"} className={"footer-box"}>
            <img src="/img/logo/logoWhite.svg" alt="" className={"logo"} />
          </Box>
          <Box component={"div"} className={"footer-box"}>
            <span>Total free customer care</span>
            <p>+82 10 0000 0000</p>
          </Box>
          <Box component={"div"} className={"footer-box"}>
            <span>Need live support?</span>
            <p>Mon - Fri, 09:00 - 18:00</p>
          </Box>
          <Box component={"div"} className={"footer-box"}>
            <p>Follow us on social media</p>
            <div className={"media-box"}>
              <FacebookOutlined />
              <Telegram />
              <Instagram />
              <Twitter />
            </div>
          </Box>
        </Stack>
        <Stack className={"right"}>
          <Box component={"div"} className={"top"}>
            <strong>Keep Yourself Up To Date</strong>
            <div className={"subscribe"}>
              <input type="text" placeholder="Your Email" />
              <span>Subscribe</span>
            </div>
          </Box>
          <Box component={"div"} className={"bottom"}>
            <div>
              <strong>Popular Search</strong>
              <span>Property for Rent</span>
              <span>Property for Sale</span>
            </div>
            <div>
              <strong>Quick Links</strong>
              <span>Terms of Use</span>
              <span>Privacy Policy</span>
              <span>Our Services</span>
              <span>Contact Support</span>
              <span>FAQs</span>
            </div>
            <div>
              <strong>Discover</strong>
              <span>Seoul</span>
              <span>Busan</span>
              <span>Incheon</span>
              <span>Jeju</span>
            </div>
          </Box>
        </Stack>
      </Stack>
      <Stack className={"second"}>
        <Stack className={"container"}>
          <span>© Nestar - All rights reserved.</span>
          <span>Privacy · Terms · Sitemap</span>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Footer;
