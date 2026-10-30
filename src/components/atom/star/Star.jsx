import Rating from "@mui/material/Rating";

const Star = ({ rating }) => {
  return (
    <div dir="ltr">
      <Rating
        style={{}}
        readOnly
        value={rating}
        defaultValue={rating}
        precision={0.5}
      />
    </div>
  );
};

export default Star;
