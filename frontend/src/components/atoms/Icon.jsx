import * as React from "react";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";
const StyledIcon = styled(Box)({ flexShrink: 0 });

const Icon = React.forwardRef(function IconRender(props, ref) {
  const {
    symbol,
    size = Icon.defaultProps.size,
    decorative = Icon.defaultProps.decorative,
    ...rest
  } = props;
  return (
    <StyledIcon
      ref={ref}
      component={symbol}
      aria-hidden={decorative || undefined}
      width={size}
      height={size}
      {...rest}
    />
  );
});

Icon.defaultProps = { size: 19, decorative: true };

export default Icon;
