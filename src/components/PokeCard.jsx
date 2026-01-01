import React, { useEffect, useRef, useState } from 'react';
import Fire2 from './Fire2';

const PokeCard = props => {
  let colors = ['yellow', 'white', 'pink'];

  const [theme, setTheme] = useState('light');

  useEffect(() => {
    if (colors.includes(props.elem.color)) {
      setTheme('dark');
    } else {
      setTheme('light');
    }
  }, []);

  //
  const fireRef = useRef(null);

  const handleClick = () => {
    if (!fireRef.current) return;

    fireRef.current.reset(); // ensure clean start
    fireRef.current.reset(); // ensure clean start
    fireRef.current.play(); // play from 0

    // stop + reset after duration
    setTimeout(() => {
      fireRef.current.reset();
    }, 1000); // adjust to animation length
  };

  return (
    <div
      style={{ backgroundColor: props.elem.color }}
      className="w-95 rounded-2xl flex flex-col overflow-hidden relative active:scale-95 tranisiton-all duration-1000 ease-out select-none cursor-pointer"
      onClick={handleClick}
    >
      <img src={props.elem.pokeImg} alt="" className="w-full h-70 drop-shadow-lg drop-shadow-black/70 p-3 pb-0" />
      <div className="w-full p-3 pt-0">
        <h1 className="text-4xl text-white text-shadow-md text-shadow-black/30 font-pokemon-solid tracking-wider text-stroke pb-2">
          {props.elem.name}
        </h1>
        <p
          style={{ color: theme === 'dark' ? `black` : `white` }}
          className="pt-2 font-semibold text-white/90 leading-tight pb-2 text-sm"
        >
          {props.elem.description}
        </p>
        <div>
          <div className="flex gap-2 items-center">
            <p
              style={{ color: theme === 'dark' ? `black` : `white` }}
              className="text-white uppercase text-sm rounded-sm pr-3"
            >
              Attack
            </p>
            <div
              style={{ backgroundColor: theme === 'dark' ? `black` : `white` }}
              className="flex-1 h-2 bg-white rounded-full overflow-hidden"
            >
              <div
                style={{ width: `${props.elem.attack}%` }}
                className="h-full bg-linear-to-r/longer from-indigo-500 to-teal-400 rounded-full"
              ></div>
            </div>
          </div>
          <div className="flex gap-2 items-center">
            <p
              style={{ color: theme === 'dark' ? `black` : `white` }}
              className="text-white uppercase text-sm rounded-sm pr-0.5"
            >
              Defence
            </p>
            <div
              style={{ backgroundColor: theme === 'dark' ? `black` : `white` }}
              className="flex-1 h-2 bg-white rounded-full overflow-hidden"
            >
              <div
                style={{ width: `${props.elem.defence}%` }}
                className="h-full bg-linear-to-r/longer from-indigo-500 to-teal-400 rounded-full"
              ></div>
            </div>
          </div>
          <div className="flex gap-2 items-center">
            <p
              style={{ color: theme === 'dark' ? `black` : `white` }}
              className="text-white uppercase text-sm rounded-sm pr-5"
            >
              Speed
            </p>
            <div
              style={{ backgroundColor: theme === 'dark' ? `black` : `white` }}
              className="flex-1 h-2 bg-white rounded-full overflow-hidden"
            >
              <div
                style={{ width: `${props.elem.speed}%` }}
                className="h-full bg-linear-to-r/longer from-indigo-500 to-teal-400 rounded-full"
              ></div>
            </div>
          </div>
        </div>
        <div className="flex gap-3 pt-1">
          <p
            style={{
              backgroundColor: theme === 'dark' ? `black` : `white`,
              color: theme === 'dark' ? `white` : `black`,
            }}
            className="px-2 bg-white text-black rounded-sm uppercase"
          >
            Height: {props.elem.height}m
          </p>
          <p
            style={{
              backgroundColor: theme === 'dark' ? `black` : `white`,
              color: theme === 'dark' ? `white` : `black`,
            }}
            className="px-2 bg-white text-black rounded-sm uppercase"
          >
            Weight: {props.elem.weight}kg
          </p>
        </div>
        <div className="flex gap-3 pt-2">
          <p
            style={{
              backgroundColor: theme === 'dark' ? `black` : `white`,
              color: theme === 'dark' ? `white` : `black`,
            }}
            className="px-2 bg-white text-black rounded-sm uppercase"
          >
            Abilities
          </p>
          <p
            style={{
              color: theme === 'dark' ? `black` : `white`,
              backgroundColor: theme === 'dark' ? `white` : `black`,
            }}
            className="uppercase text-white text-sm bg-black  px-2 rounded-sm flex items-center"
          >
            {props.elem.ability1}
          </p>
          <p
            style={{
              color: theme === 'dark' ? `black` : `white`,
              backgroundColor: theme === 'dark' ? `white` : `black`,
            }}
            className="uppercase text-white text-sm bg-black  px-2 rounded-sm flex items-center"
          >
            {props.elem.ability2}
          </p>
        </div>
      </div>
      <div
        style={{ color: theme === 'dark' ? `black` : `white` }}
        className="
            absolute text-white text-2xl font-bold left-3 top-2 text-shadow-md"
      >
        #{props.idx + 1}
      </div>

      <div className="absolute bottom-0 top-15 scale-150 inset-0">
        <Fire2 ref={fireRef} speed={1.2} />
      </div>
    </div>
  );
};

export default PokeCard;
