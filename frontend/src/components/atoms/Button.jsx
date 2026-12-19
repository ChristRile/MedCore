import * as React from "react";
import MuiButton from "@mui/material/Button";
import { styled } from "@mui/material/styles";

const StyledButton = styled(MuiButton)(({ theme }) => ({
  padding: theme.spacing(0.9, 2),
}));

const Button = React.forwardRef(function ButtonRender(props, ref) {
  const {
    children,
    variant = Button.defaultProps.variant,
    fullWidth = Button.defaultProps.fullWidth,
    type = "button",
    color = variant === "text" ? "inherit" : "primary",
    ...rest
  } = props;

  return (
    <StyledButton
      ref={ref}
      type={type}
      variant={variant}
      fullWidth={fullWidth}
      color={color}
      disableElevation
      {...rest}
    >
      {children}
    </StyledButton>
  );
});

Button.defaultProps = {
  variant: "contained",
  fullWidth: false,
};

export default Button;
