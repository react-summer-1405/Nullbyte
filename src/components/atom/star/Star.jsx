import Rating from "@mui/material/Rating";

const Star = ({ rating,showSkeleton = false }) => {
  return (
    <div dir="ltr">
      <Rating
        style={{}}
        readOnly
        value={showSkeleton ? 5 : (rating ?? 0)}
        precision={0.5}
      />
    </div>
  );
};

export default Star;
