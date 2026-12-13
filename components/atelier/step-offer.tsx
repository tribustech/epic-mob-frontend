"use client";

import { Info, PencilRuler, PhoneCall, Ruler, ShieldCheck, Wrench } from "lucide-react";
import { categoryRules } from "@/lib/atelier/categories";
import { currentGlass, doorsSummary, hasGlass, hasMirror } from "@/lib/atelier/door-types";
import { effectiveHandle, handleText, usesFronts } from "@/lib/atelier/handles";
import { ralNameRo } from "@/lib/atelier/ral-names";
import { FRONT_MATERIAL_LABEL, type ResolvedPalette } from "@/lib/atelier/palettes";
import { COMBO_PRESETS, presetById, presetsFor } from "@/lib/atelier/presets";
import type { AtelierCatalog, AtelierConfig } from "@/lib/atelier/types";
import { glazingOf } from "./glass-look";
import { swatchStyle, worktopLook, type MaterialLook } from "./material-look";
import { LAYOUT_LABELS, MODULE_LABELS, isBath, kitchenLayout, upperOf } from "@/lib/atelier/kitchen";
import { compartmentsText, drawerRunnersText } from "@/lib/atelier/offer-summary";
import { MiniPreview } from "./mini-preview";
import { LeadSent, RequestForm, leadSentFor, type LeadStatus } from "./request-form";
import { shapeKey, shapeOf, type LeadContact, type StepId } from "./session";
import { ShareBlock, WhatsAppOffer } from "./share-block";
import { Section, cm, decorName, decorTitle, formatLei, plural } from "./ui";

function Row({
  label,
  step,
  anchor,
  onStep,
  children,
}: {
  label: string;
  step: StepId;
  /** the section of that step „Modifică" lands on (scrolled into view and highlighted) */
  anchor: string;
  onStep: (step: StepId, anchor?: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="atelier-summary__row">
      <dt>{label}</dt>
      <dd>{children}</dd>
      <button type="button" className="atelier-textbtn" onClick={() => onStep(step, anchor)} aria-label={`Modifică: ${label}`}>
        Modifică
      </button>
    </div>
  );
}

function Decor({ look, name, material }: { look: MaterialLook; name: string; material?: string }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <span className="atelier-current__dot" style={swatchStyle(look)} aria-hidden="true" />
      {material ? (
        <span className="flex min-w-0 flex-col">
          <span className="truncate">{decorTitle(name)}</span>
          <span className="atelier-hint">{material}</span>
        </span>
      ) : (
        <span className="min-w-0 truncate">{decorTitle(name)}</span>
      )}
    </span>
  );
}

export function StepOffer({
  catalog,
  config,
  palettes,
  activePalette,
  carcass,
  front,
  price,
  priceNote,
  notes,
  blocked,
  unavailable,
  contact,
  onContact,
  status,
  onStatus,
  onStep,
  onStartOver,
}: {
  catalog: AtelierCatalog;
  config: AtelierConfig;
  palettes: ResolvedPalette[];
  activePalette: string | null;
  carcass: MaterialLook;
  front: MaterialLook;
  price: number | null;
  /** routine remarks from the price service (not errors) */
  notes: string[];
  /** shown instead of the price when there is none (errors, unavailable, still computing) */
  priceNote: string;
  blocked: boolean;
  /** no price can be computed right now: the request cannot be sent */
  unavailable: boolean;
  contact: LeadContact;
  onContact: (contact: LeadContact) => void;
  status: LeadStatus;
  onStatus: (status: LeadStatus) => void;
  onStep: (step: StepId, anchor?: string) => void;
  /** after a sent request: start a fresh configuration (contact details stay) */
  onStartOver: () => void;
}) {
  const key = shapeKey(config);
  const preset = presetsFor(config.category).find((p) => shapeKey(p.shape) === key);
  // still exactly a ready-made combination (model + colours)?
  const combo = COMBO_PRESETS.find((c) => {
    const base = presetById(c.presetId);
    return c.paletteId === activePalette && !!base && shapeKey(base.shape) === key;
  });
  const palette = palettes.find((p) => p.id === activePalette);
  const category = categoryRules(config.category).label;
  const carcassName = catalog.carcass.find((m) => m.id === config.carcassMaterialId)?.name ?? "—";
  const { fronts } = config;
  const ral = catalog.ral.find((r) => r.code === fronts.ralCode);
  // the material first (PAL / AGT / MDF vopsit: it makes the price), then the colour
  const frontColour =
    fronts.kind === "MDF_VOPSIT"
      ? ral ? `${ralNameRo(ral.name) || ral.code} (${ral.code})${fronts.faces === 2 ? ", vopsit pe ambele fețe" : ""}` : null
      : catalog.fronts[fronts.kind].find((m) => m.id === fronts.materialId)?.name ?? null;
  const frontName = frontColour ?? "—";
  const doors = doorsSummary(config);
  // which mirror / glass, when a door has one and the catalog names the types
  const mirror = hasMirror(config) ? currentGlass(catalog.glass?.mirrors, config.doors.mirrorId) : null;
  const glass = hasGlass(config) ? currentGlass(catalog.glass?.glasses, config.doors.glassId) : null;
  const bottom =
    config.category === "SEPARATOR"
      ? !config.bottom || config.bottom.type === "NONE"
        ? "deschis până jos"
        : config.bottom.type === "SERTARE"
          ? `${plural(config.bottom.drawers ?? 2, "sertar", "sertare")} jos`
          : "uși jos"
      : null;
  const shownHandle = effectiveHandle(config);
  const handle = shownHandle ? handleText(shownHandle) : null;
  const dressing = config.category === "DRESSING";
  const kitchen = (config.category === "BUCATARIE" || config.category === "BAIE");
  const bath = isBath(config);
  const worktop = kitchen ? worktopLook(catalog, config) : null;
  const worktopName = (catalog.worktops ?? []).find((m) => m.id === config.kitchen?.worktopId)?.name ?? "—";
  const kitchenModules = kitchen
    ? [...config.columns, ...(config.kitchen?.legB && kitchenLayout(config) !== "LINIAR" ? config.kitchen.legB.columns : [])]
    : [];
  const appliances = kitchenModules
    .map((c) => c.content)
    .filter((c, i, all) => ["CHIUVETA", "CUPTOR", "PLITA", "MASINA_VASE", "FRIGIDER", "COLOANA_CUPTOR", "LAVOAR", "MASINA_SPALAT"].includes(c) && all.indexOf(c) === i)
    .map((c) => MODULE_LABELS[c]?.toLowerCase())
    .filter(Boolean);
  const mirrors = bath ? config.columns.filter((c) => upperOf(c, true) === "OGLINDA").length : 0;
  const sent = leadSentFor(status, config);
  const runners = drawerRunnersText(config, catalog);

  return (
    <div className="atelier-stack">
      {sent && <LeadSent onAgain={onStartOver} />}
      <Section title="Configurația ta">
        <div className="atelier-summary">
          <div className="atelier-summary__top">
            <span className="atelier-summary__art">
              <MiniPreview shape={shapeOf(config)} carcass={carcass} front={front} worktop={worktop} glazing={glazingOf(catalog, config.doors)} className="h-full w-full" />
            </span>
            <div className="min-w-0">
              <p className="atelier-summary__name">{combo?.name ?? preset?.name ?? "Configurație personalizată"}</p>
              <p className="atelier-hint">
                {combo && preset ? `${category} · ${preset.name}` : category}
              </p>
              <p className="atelier-summary__price">
                {price != null ? formatLei(price) : <span className="atelier-summary__note">{priceNote}</span>}
              </p>
              {price != null && <p className="atelier-hint">preț estimativ — cel final se stabilește după măsurători</p>}
            </div>
          </div>
          {!sent && !blocked && <WhatsAppOffer config={config} price={price} />}
          <dl>
            {bath ? (
              <Row label="Dimensiuni" step="dimensiuni" anchor="dimensiuni" onStep={onStep}>
                {cm(config.widthMm)} × {cm(config.heightMm)} × {cm(config.depthMm)} cm · {config.legsMm === 0 ? "suspendat" : "pe picioare"}
              </Row>
            ) : kitchen ? (
              <Row label="Dimensiuni" step="dimensiuni" anchor="dimensiuni" onStep={onStep}>
                {LAYOUT_LABELS[kitchenLayout(config)]} · {cm(config.widthMm)}
                {config.kitchen?.legB && kitchenLayout(config) !== "LINIAR" ? ` + ${cm(config.kitchen.legB.widthMm)}` : ""} cm, înaltă de{" "}
                {cm(config.heightMm)} cm
              </Row>
            ) : (
              <Row label="Dimensiuni" step="dimensiuni" anchor="dimensiuni" onStep={onStep}>
                {cm(config.widthMm)} × {cm(config.heightMm)} × {cm(config.depthMm)} cm
              </Row>
            )}
            {palette && (
              <Row label="Culori" step="culori" anchor="culori" onStep={onStep}>
                {palette.name}
              </Row>
            )}
            <Row label="Corp" step="culori" anchor="corp" onStep={onStep}>
              <Decor look={carcass} name={carcassName} />
            </Row>
            {/* only when a door or a drawer front is really made of it (not behind all-mirror doors) */}
            {usesFronts(config) && (
              <Row label="Fronturi" step="culori" anchor="fronturi" onStep={onStep}>
                <Decor look={front} name={frontName} material={FRONT_MATERIAL_LABEL[fronts.kind]} />
              </Row>
            )}
            {kitchen && (
              <Row label="Blat" step="culori" anchor="blat" onStep={onStep}>
                {worktop ? <Decor look={worktop} name={worktopName} /> : "—"}
              </Row>
            )}
            {kitchen ? (
              <Row label="Module" step="interior" anchor="coloane" onStep={onStep}>
                {plural(kitchenModules.length, "modul", "module")}
                {appliances.length ? ` · ${bath ? "" : "loc pentru "}${appliances.join(", ")}` : ""}
                {mirrors ? ` · ${mirrors > 1 ? `${mirrors} dulapuri` : "dulap"} cu oglindă` : ""}
                {config.kitchen?.led ? " · LED sub dulapuri" : ""}
              </Row>
            ) : (
              <Row label={dressing ? "Interior" : "Compartimente"} step="interior" anchor={bottom && !dressing ? "jos" : "coloane"} onStep={onStep}>
                {compartmentsText(config)}
                {bottom ? ` · ${bottom}` : ""}
              </Row>
            )}
            {runners && (
              <Row label="Sertare" step="interior" anchor="sertare" onStep={onStep}>
                {runners}
              </Row>
            )}
            {doors && (
              <Row label="Uși" step="usi" anchor="usi" onStep={onStep}>
                {doors}
              </Row>
            )}
            {mirror && (
              <Row label="Oglindă" step="usi" anchor="oglinda" onStep={onStep}>
                {decorName(mirror.name)}
              </Row>
            )}
            {glass && (
              <Row label="Sticlă" step="usi" anchor="sticla" onStep={onStep}>
                {decorName(glass.name)}
              </Row>
            )}
            {handle && (
              <Row label="Mânere" step="usi" anchor="manere" onStep={onStep}>
                {handle}
              </Row>
            )}
          </dl>
        </div>
      </Section>

      {notes.length > 0 && (
        <div className="atelier-notes">
          <p className="atelier-notes__title">
            <Info size={15} aria-hidden="true" /> De știut
          </p>
          <ul>
            {notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <p className="atelier-hint mt-1">Sunt recomandări, nu probleme — le lămurim împreună la măsurători.</p>
        </div>
      )}

      <Section title="Ce primești">
        <ul className="atelier-gets">
          <li>
            <Ruler size={18} aria-hidden="true" />
            <span>Măsurători la tine acasă</span>
          </li>
          <li>
            <PencilRuler size={18} aria-hidden="true" />
            <span>Proiect pe dimensiunile tale</span>
          </li>
          <li>
            <Wrench size={18} aria-hidden="true" />
            <span>Montaj inclus</span>
          </li>
          <li>
            <ShieldCheck size={18} aria-hidden="true" />
            <span>Garanție 5 ani</span>
          </li>
        </ul>
      </Section>

      {!sent && (
        <Section title="Sau te sunăm noi" hint="Lasă numele și telefonul. Te sunăm, venim la măsurători și îți confirmăm prețul final.">
          <RequestForm
            config={config}
            blocked={blocked}
            unavailable={unavailable}
            contact={contact}
            onContact={onContact}
            price={price}
            status={status}
            onStatus={onStatus}
          />
          <ul className="atelier-trust">
            <li>
              <PhoneCall size={16} aria-hidden="true" />
              <span>Te sunăm noi ca să stabilim detaliile.</span>
            </li>
            <li>
              <Ruler size={16} aria-hidden="true" />
              <span>Venim la măsurători; prețul de aici este estimativ.</span>
            </li>
            <li>
              <ShieldCheck size={16} aria-hidden="true" />
              <span>Fără obligații: cererea nu este o comandă.</span>
            </li>
          </ul>
        </Section>
      )}

      <ShareBlock config={config} />
    </div>
  );
}
