import { useState } from "react";
import { Button } from "../Button";
import "./StaySave.css";

/** The listing's local wishlist state uses the kit's native Save button. */
export function StaySave() {
  const [saved, setSaved] = useState(false);
  return (
    <span className="ds-stay-save" data-testid="ds-stay-save">
      <Button presentation="save" aria-pressed={saved} onClick={() => setSaved(previous => !previous)}>
        {saved ? "Saved" : "Save"}
      </Button>
    </span>
  );
}
