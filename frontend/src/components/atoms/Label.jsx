import * as React from "react";
import { styled } from "@mui/material/styles";
const StyledLabel = styled("label")`
  display: block;
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 7px;
`;

const Label = React.forwardRef(function LabelRender(props, ref) {
  const { as = Label.defaultProps.as, ...rest } = props;
  return <StyledLabel ref={ref} as={as} {...rest} />;
});

Label.defaultProps = { as: "label" };

export default Label;
