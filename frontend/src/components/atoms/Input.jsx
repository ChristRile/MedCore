import * as React from "react";
import { styled } from "@mui/material/styles";
const StyledInput = styled("input")`
  font: inherit;
  height: 48px;
  min-width: 0;
  flex: 1;
  width: 100%;
  font-size: 16px;
  color: #152c3d;
  border: 0;
  background: transparent;
  &::placeholder {
    color: #66798a;
    font-size: 14px;
  }
`;

const Input = React.forwardRef(function InputRender(props, ref) {
  const { type = Input.defaultProps.type, ...rest } = props;
  return <StyledInput ref={ref} type={type} {...rest} />;
});

Input.defaultProps = { type: "text" };

export default Input;
