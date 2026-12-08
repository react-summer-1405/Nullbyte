
import Rating from "@mui/material/Rating";

const Star = ({ rating, showSkeleton = false }) => {
  return (
    <div dir="ltr">
      <Rating
        readOnly
        value={showSkeleton ? 5 : (rating ?? 0)}
        precision={0.5}
        sx={{
          "& .MuiRating-iconFilled": {
            color: "#F5B50A",
          },
          "& .MuiRating-iconEmpty": {
            color: "var(--rating-empty-color, #BDBDBD)",
          },
          "& .MuiRating-iconHover": {
            color: "#F5B50A",
          },
        }}
      />
    </div>
  );
};

export default Star;
