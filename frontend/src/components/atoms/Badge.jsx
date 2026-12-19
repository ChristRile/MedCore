import * as React from "react";
import { styled } from "@mui/material/styles";
const StyledBadge = styled("span")`
  background: #ddf3ef;
  color: #006969;
  padding: 3px 14px;
  border-radius: 4px;
  text-transform: capitalize;
  font-size: 12px;
`;

const Badge = React.forwardRef(function BadgeRender(props, ref) {
  const { as = Badge.defaultProps.as, ...rest } = props;
  return <StyledBadge ref={ref} as={as} {...rest} />;
});

Badge.defaultProps = { as: "span" };

export default Badge;
