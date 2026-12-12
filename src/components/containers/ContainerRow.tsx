import { Fragment } from "react";
import { useNavigate } from "react-router-dom";
import * as Checkbox from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import type { ContainerInfo, PortMapping } from "../../lib/types";
import StatusBadge from "../ui/StatusBadge";
import ContainerActions from "./ContainerActions";

interface ContainerRowProps {
  container: ContainerInfo;
  selected: boolean;
  onToggleSelect: (id: string) => void;
  onAction: () => void; // table-level refresh; action kind isn't needed here
}

function formatPorts(ports: PortMapping[]): string[] {
  const mapped = ports
    .filter((p) => p.publicPort !== null)
    .map((p) => `${p.publicPort}:${p.privatePort}/${p.protocol}`);
  if (mapped.length > 0) return mapped;
  return ports.map((p) => `${p.privatePort}/${p.protocol}`).slice(0, 3);
}

function shortId(id: string): string {
  return id.slice(0, 12);
}

export default function ContainerRow({
  container,
  selected,
  onToggleSelect,
  onAction,
}: ContainerRowProps) {
  const navigate = useNavigate();
  const ports = formatPorts(container.ports);

  return (
    <tr
      className="group border-b border-border hover:bg-surface-overlay/40 cursor-pointer transition-colors"
      onClick={() => navigate(`/containers/${container.id}`)}
    >
      <td className="px-3 py-2" onClick={(e) => e.stopPropagation()}>
        <Checkbox.Root
          checked={selected}
          onCheckedChange={() => onToggleSelect(container.id)}
          className="w-4 h-4 rounded border border-border bg-surface flex items-center justify-center data-[state=checked]:bg-docker-blue data-[state=checked]:border-docker-blue"
          aria-label={`Select ${container.name}`}
        >
          <Checkbox.Indicator>
            <Check className="w-3 h-3 text-surface" strokeWidth={3} />
          </Checkbox.Indicator>
        </Checkbox.Root>
      </td>
      <td className="px-3 py-2">
        <StatusBadge state={container.state} />
      </td>
      <td className="px-3 py-2 font-medium text-text-primary whitespace-nowrap">
        {container.name}
      </td>
      {/* w-full + max-w-0: take the leftover width, and truncate rather than widen the table. */}
      <td
        className="px-3 py-2 w-full max-w-0 truncate text-text-secondary font-mono text-xs"
        title={container.image}
      >
        {container.image}
      </td>
      <td className="px-3 py-2 text-text-secondary text-xs whitespace-nowrap">
        {container.status || "-"}
      </td>
      <td className="px-3 py-2 text-text-secondary font-mono text-xs">
        {ports.length === 0
          ? "-"
          : ports.map((port, i) => (
              // Wrap between mappings, never inside one.
              <Fragment key={i}>
                {i > 0 && ", "}
                <span className="whitespace-nowrap">{port}</span>
              </Fragment>
            ))}
      </td>
      <td className="hidden @4xl:table-cell px-3 py-2 text-text-muted font-mono text-xs">
        {shortId(container.id)}
      </td>
      {/* Pinned while the table scrolls sideways. Needs an opaque background, so the row's
          translucent hover tint is reproduced as a solid mix. */}
      <td
        className="sticky right-0 px-3 py-2 text-right transition-colors bg-surface-raised group-hover:bg-[color-mix(in_srgb,var(--color-surface-overlay)_40%,var(--color-surface-raised))]"
        onClick={(e) => e.stopPropagation()}
      >
        <ContainerActions container={container} onAction={() => onAction()} />
      </td>
    </tr>
  );
}
