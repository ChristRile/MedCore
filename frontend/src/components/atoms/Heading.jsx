import * as React from "react";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
const StyledHeading = styled(Typography)({ margin: 0 });

const Heading = React.forwardRef(function HeadingRender(props, ref) {
  const {
    component = Heading.defaultProps.component,
    variant = Heading.defaultProps.variant,
    ...rest
  } = props;
  return (
    <StyledHeading
      ref={ref}
      component={component}
      variant={variant}
      {...rest}
    />
  );
});

Heading.defaultProps = { component: "h1", variant: "h1" };

export default Heading;
