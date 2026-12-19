import * as React from "react";
import { styled } from "@mui/material/styles";
const StyledBrand = styled("div")({
  fontSize: 38,
  lineHeight: 1.25,
  fontWeight: 700,
  borderBottom: "1px solid #315161",
  paddingBottom: 12,
  "@media(max-width:800px)": {
    fontSize: 25,
    border: 0,
    padding: 0,
    "& small": { marginTop: 3, fontSize: 10 },
  },
});

const Brand = React.forwardRef(function BrandRender(props, ref) {
  const {
    name = Brand.defaultProps.name,
    subtitle = Brand.defaultProps.subtitle,
    ...rest
  } = props;
  return (
    <StyledBrand ref={ref} {...rest}>
      {name}
      {subtitle && <small>{subtitle}</small>}
    </StyledBrand>
  );
});

Brand.defaultProps = {
  name: "Medcore",
  subtitle: "Hospital management system",
};

export default Brand;
