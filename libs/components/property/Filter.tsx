import React, { useState } from "react";
import {
  Stack,
  Typography,
  Checkbox,
  Button,
  OutlinedInput,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tooltip,
  IconButton,
} from "@mui/material";
import {
  propertyLocations,
  propertyOptions,
  propertySquare,
  propertyTypes,
} from "../../config";
import RefreshIcon from "@mui/icons-material/Refresh";

const menuProps = { PaperProps: { style: { maxHeight: 200 } } };

const Filter = () => {
  const [searchText, setSearchText] = useState<string>("");
  // Belgilangan checkbox'lar: location, type va option'lar bitta array'da
  const [checked, setChecked] = useState<string[]>([]);
  const [rooms, setRooms] = useState<number[]>([2, 4]);
  const [beds, setBeds] = useState<number[]>([2]);
  const [square, setSquare] = useState({ start: 0, end: 500 });
  const [propertyPrice, setPropertyPrice] = useState({
    start: 0,
    end: 250000,
  });

  /** HANDLERS **/
  // Array ichida bo'lsa olib tashlaydi, bo'lmasa qo'shadi
  const toggle = <T,>(list: T[], value: T): T[] =>
    list.includes(value)
      ? list.filter((ele) => ele !== value)
      : [...list, value];

  // Inputdan faqat raqamlarni qoldiradi
  const toNumber = (value: string): number => Number(value.replace(/\D/g, ""));

  const resetHandler = () => {
    setSearchText("");
    setChecked([]);
    setRooms([]);
    setBeds([]);
    setSquare({ start: 0, end: 500 });
    setPropertyPrice({ start: 0, end: 250000 });
  };

  /** RENDERS **/
  const renderCheckbox = (name: string) => (
    <Stack className={"input-box"} key={name}>
      <Checkbox
        id={name}
        size={"small"}
        color={"default"}
        checked={checked.includes(name)}
        onChange={() => setChecked(toggle(checked, name))}
      />
      <label htmlFor={name}>{name}</label>
    </Stack>
  );

  // Hech biri tanlanmasa "Any" belgilangan bo'ladi
  const renderNumbers = (list: number[], setList: (l: number[]) => void) => (
    <Stack className={"button-group"}>
      <Button
        className={list.length === 0 ? "on" : ""}
        onClick={() => setList([])}
      >
        Any
      </Button>
      {[1, 2, 3, 4, 5].map((num) => (
        <Button
          key={num}
          className={list.includes(num) ? "on" : ""}
          onClick={() => setList(toggle(list, num))}
        >
          {num === 5 ? "5+" : num}
        </Button>
      ))}
    </Stack>
  );

  return (
    <Stack className={"filter-main"}>
      <Stack className={"find-your-home"} mb={"40px"}>
        <Typography className={"title-main"}>Find Your Home</Typography>
        <Stack className={"search-box"}>
          <OutlinedInput
            value={searchText}
            type={"text"}
            className={"search-input"}
            placeholder={"What are you looking?"}
            onChange={(e: any) => setSearchText(e.target.value)}
          />
          <img src={"/img/icons/search_icon.png"} alt={""} />
          <Tooltip title="Reset">
            <IconButton onClick={resetHandler}>
              <RefreshIcon />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>

      <Stack className={"find-your-home"} mb={"30px"}>
        <p className={"title"} style={{ textShadow: "0px 3px 4px #b9b9b9" }}>
          Location
        </p>
        <Stack className={"property-location"}>
          {propertyLocations.map(renderCheckbox)}
        </Stack>
      </Stack>

      <Stack className={"find-your-home"} mb={"30px"}>
        <p className={"title"}>Property Type</p>
        {propertyTypes.map(renderCheckbox)}
      </Stack>

      <Stack className={"find-your-home"} mb={"30px"}>
        <p className={"title"}>Rooms</p>
        {renderNumbers(rooms, setRooms)}
      </Stack>

      <Stack className={"find-your-home"} mb={"30px"}>
        <p className={"title"}>Bedrooms</p>
        {renderNumbers(beds, setBeds)}
      </Stack>

      <Stack className={"find-your-home"} mb={"30px"}>
        <p className={"title"}>Options</p>
        {propertyOptions.map(renderCheckbox)}
      </Stack>

      <Stack className={"find-your-home"} mb={"30px"}>
        <p className={"title"}>Square meter</p>
        <Stack className={"range-box square-box"}>
          <FormControl>
            <InputLabel id="square-min">Min</InputLabel>
            <Select
              labelId="square-min"
              label="Min"
              value={square.start}
              onChange={(e) =>
                setSquare({ ...square, start: Number(e.target.value) })
              }
              MenuProps={menuProps}
            >
              {propertySquare.map((size) => (
                <MenuItem key={size} value={size} disabled={size > square.end}>
                  {size}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <div className={"central-divider"}></div>
          <FormControl>
            <InputLabel id="square-max">Max</InputLabel>
            <Select
              labelId="square-max"
              label="Max"
              value={square.end}
              onChange={(e) =>
                setSquare({ ...square, end: Number(e.target.value) })
              }
              MenuProps={menuProps}
            >
              {propertySquare.map((size) => (
                <MenuItem
                  key={size}
                  value={size}
                  disabled={size < square.start}
                >
                  {size}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </Stack>

      <Stack className={"find-your-home"}>
        <p className={"title"}>Price Range</p>
        <Stack className={"range-box"}>
          <input
            type="text"
            inputMode="numeric"
            aria-label="Min price"
            value={propertyPrice.start}
            onChange={(e) =>
              setPropertyPrice({
                ...propertyPrice,
                start: toNumber(e.target.value),
              })
            }
          />
          <div className={"central-divider"}></div>
          <input
            type="text"
            inputMode="numeric"
            aria-label="Max price"
            value={propertyPrice.end}
            onChange={(e) =>
              setPropertyPrice({
                ...propertyPrice,
                end: toNumber(e.target.value),
              })
            }
          />
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Filter;
