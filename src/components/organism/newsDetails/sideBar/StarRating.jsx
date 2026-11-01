
export default function StarRating({ rating = 0 }) {


  const starPath =
    "M12 1.5 L15.1 8.5 L22.5 9.3 L17 14.3 L18.5 21.8 L12 18 L5.5 21.8 L7 14.3 L1.5 9.3 L8.9 8.5 Z";

  const value = Math.max(0, Math.min(5, Number(rating) || 0));

  return (
    <div className="flex gap-3" dir="ltr">
      {[1, 2, 3, 4, 5].map((star) => {
        const fill = Math.max(0, Math.min(1, value - star + 1));

        return (

          <svg
            key={star}
            width="24"
            height="24"
            viewBox="0 0 24 24"
            className="shrink-0"
          >
            <defs>
              <clipPath id={`star-fill-${star}`}>
                <rect
                  x="0"
                  y="0"
                  width={24 * fill}
                  height="24"
                />
              </clipPath>
            </defs>

            <path
              d={starPath}
              fill="#EAEAEA"
            />

            <path
              d={starPath}
              fill="#F8BC24"
              clipPath={`url(#star-fill-${star})`}
            />

            <path
              d={starPath}
              fill="none"
              stroke={fill > 0 ? "#F8BC24" : "#EAEAEA"}
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>

        );
      })}
    </div>
  );
}
