import { Rhino, Tiger } from "./Animals";

type ForestSceneProps = {
  animal: "tiger" | "rhino";
  className?: string;
};

export default function ForestScene({ animal, className }: ForestSceneProps) {
  return (
    <svg
      viewBox="0 0 400 320"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <rect width="400" height="320" fill="#F4EFE4" />
      <circle cx="282" cy="52" r="22" fill="#E2A63F" />

      <path
        d="M0 118C60 96 120 112 180 102 240 92 320 106 400 88V320H0Z"
        fill="#DCE9D8"
      />
      <path
        d="M0 146C80 118 160 140 240 128 310 116 360 132 400 122V320H0Z"
        fill="#B9D5B1"
      />
      <path d="M0 170C70 150 140 162 200 186V320H0Z" fill="#7FAE78" />
      <path d="M200 186C260 158 330 146 400 164V320H200Z" fill="#5D9460" />

      <path
        d="M0 186C46 178 84 198 96 238 104 268 82 300 52 320H0Z"
        fill="#1F5138"
      />
      <path
        d="M400 186C354 178 316 198 304 238 296 268 318 300 348 320H400Z"
        fill="#1F5138"
      />
      <path
        d="M0 244C28 236 54 250 62 276 66 296 54 312 36 320H0Z"
        fill="#2E6B4B"
      />
      <path
        d="M400 244C372 236 346 250 338 276 334 296 346 312 364 320H400Z"
        fill="#2E6B4B"
      />

      <path
        d="M138 320C150 252 176 208 200 192 224 208 250 252 262 320Z"
        fill="#E7F0E2"
      />
      <path
        d="M200 196c6-6 14-2 20-14 5-10-4-16 6-24"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={6}
        strokeLinecap="round"
      />

      <g fill="#1E5237">
        <path d="M-8-8C64 0 104 26 116 70 62 62 14 42-8 12Z" />
        <path d="M408-8C336 0 296 26 284 70 338 62 386 42 408 12Z" />
      </g>
      <g fill="#2E6B4B">
        <path d="M-8 26C34 38 62 68 72 108 34 92 6 64-8 42Z" />
        <path d="M408 26C366 38 338 68 328 108 366 92 394 64 408 42Z" />
      </g>
      <g fill="#7FAE78">
        <path d="M-8 62C16 70 36 88 44 112 20 104 2 88-8 74Z" />
        <path d="M408 62C384 70 364 88 356 112 380 104 398 88 408 74Z" />
      </g>

      <g fill="#A9CBA0">
        <path d="M60 320C58 298 66 282 80 272 80 292 74 308 66 320Z" />
        <path d="M340 320C342 298 334 282 320 272 320 292 326 308 334 320Z" />
      </g>
      <g fill="#8FBE8E">
        <path d="M62 320C48 306 40 290 40 274 54 284 62 300 66 318Z" />
        <path d="M338 320C352 306 360 290 360 274 346 284 338 300 334 318Z" />
      </g>

      {animal === "tiger" ? (
        <Tiger x={152} y={190} width={96} height={96} />
      ) : (
        <Rhino x={137} y={198} width={126} height={86} />
      )}
    </svg>
  );
}
