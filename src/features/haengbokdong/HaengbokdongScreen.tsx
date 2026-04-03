"use client";

import { useDeferredValue, useEffect, useMemo, useState, useTransition } from "react";
import { Search, Sparkles, Trees, Users, Waves } from "lucide-react";
import { buildAgentAvatarPortraitDataUrl } from "@/lib/avatars/profilePortrait";
import {
  HAENGBOKDONG_MODES,
  HAENGBOKDONG_PILLARS,
  HAENGBOKDONG_RESIDENTS,
  HAENGBOKDONG_TAGS,
  type HaengbokdongMode,
} from "@/features/haengbokdong/data";
import { HaengbokdongWorld3D } from "@/features/haengbokdong/HaengbokdongWorld3D";

const MODE_ICONS = {
  archive: Waves,
  living: Users,
  omega: Sparkles,
} as const;

export function HaengbokdongScreen() {
  const [mode, setMode] = useState<HaengbokdongMode>("omega");
  const [selectedResidentId, setSelectedResidentId] = useState(
    HAENGBOKDONG_RESIDENTS[0]?.id ?? null,
  );
  const [searchText, setSearchText] = useState("");
  const deferredSearch = useDeferredValue(searchText);
  const [isPending, startTransition] = useTransition();

  const modeMeta =
    HAENGBOKDONG_MODES.find((entry) => entry.id === mode) ?? HAENGBOKDONG_MODES[0];

  const filteredResidents = useMemo(() => {
    const query = deferredSearch.trim().toLowerCase();
    if (!query) return HAENGBOKDONG_RESIDENTS;
    return HAENGBOKDONG_RESIDENTS.filter((resident) => {
      const haystack = [
        resident.name,
        resident.subtitle,
        resident.thesis,
        resident.tags.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [deferredSearch]);

  useEffect(() => {
    if (!filteredResidents.some((resident) => resident.id === selectedResidentId)) {
      setSelectedResidentId(filteredResidents[0]?.id ?? null);
    }
  }, [filteredResidents, selectedResidentId]);

  const selectedResident =
    HAENGBOKDONG_RESIDENTS.find((resident) => resident.id === selectedResidentId) ??
    HAENGBOKDONG_RESIDENTS[0];

  const selectedPortrait = selectedResident
    ? buildAgentAvatarPortraitDataUrl(selectedResident.avatarProfile)
    : null;

  return (
    <div
      className="h-full w-full overflow-y-auto"
      style={{
        backgroundImage: modeMeta.background,
      }}
    >
      <div className="mx-auto flex min-h-full max-w-[1700px] flex-col gap-5 px-4 py-4 md:px-6 lg:px-8">
        <div className="grid min-h-[calc(100vh-2rem)] gap-5 lg:grid-cols-[320px,minmax(0,1fr),340px]">
          <aside
            className="relative overflow-hidden rounded-[28px] border p-5 shadow-2xl"
            style={{
              background: modeMeta.panel,
              borderColor: modeMeta.line,
            }}
          >
            <div
              className="absolute inset-x-0 top-0 h-px"
              style={{ background: `linear-gradient(90deg, transparent, ${modeMeta.accent}, transparent)` }}
            />
            <div className="space-y-5">
              <div className="space-y-3">
                <div
                  className="inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em]"
                  style={{ borderColor: modeMeta.line, color: modeMeta.accent }}
                >
                  22B Labs · 행복동 Ω
                </div>
                <div className="space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-white/45">
                    {modeMeta.eyebrow}
                  </p>
                  <h1 className="font-[var(--font-display)] text-5xl leading-none text-white md:text-6xl">
                    행복동이
                    <br />
                    3D 생활권이 되면
                  </h1>
                  <p className="max-w-sm text-sm leading-6 text-white/72">
                    {modeMeta.headline}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.22em] text-white/40">
                  Evolution Mode
                </p>
                <div className="grid gap-2">
                  {HAENGBOKDONG_MODES.map((entry) => {
                    const Icon = MODE_ICONS[entry.id];
                    const active = entry.id === mode;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() =>
                          startTransition(() => {
                            setMode(entry.id);
                          })
                        }
                        className="rounded-2xl border px-4 py-3 text-left transition-colors"
                        style={{
                          borderColor: active ? entry.line : "rgba(255,255,255,0.08)",
                          background: active ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.02)",
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="flex h-9 w-9 items-center justify-center rounded-full"
                            style={{ background: "rgba(255,255,255,0.06)", color: entry.accent }}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-white">{entry.label}</div>
                            <div className="text-xs leading-5 text-white/52">{entry.description}</div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div className="text-xs text-white/45">
                  {isPending ? "월드 분위기를 다시 정렬하는 중입니다." : "모드는 복고가 아니라 진화 방향을 설명합니다."}
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-[11px] uppercase tracking-[0.22em] text-white/40">
                  Design Thesis
                </p>
                <p className="text-sm leading-6 text-white/74">{modeMeta.description}</p>
              </div>

              <div className="space-y-3">
                <p className="text-[11px] uppercase tracking-[0.22em] text-white/40">3 Pillars</p>
                <div className="space-y-3">
                  {HAENGBOKDONG_PILLARS.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="rounded-2xl border px-4 py-3"
                      style={{
                        borderColor: "rgba(255,255,255,0.08)",
                        background: "rgba(255,255,255,0.025)",
                      }}
                    >
                      <div className="text-sm font-semibold text-white">{pillar.title}</div>
                      <div className="mt-1 text-xs leading-5 text-white/58">{pillar.body}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <section
            className="relative overflow-hidden rounded-[32px] border shadow-2xl"
            style={{
              background: "rgba(6, 11, 22, 0.7)",
              borderColor: modeMeta.line,
            }}
          >
            <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-3 px-5 py-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-white/44">
                  Haengbokdong Omega
                </p>
                <h2 className="mt-1 text-lg font-semibold text-white">
                  관계 중심 마을을 Claw3D 위에 다시 세운 프로토타입
                </h2>
              </div>
              <div
                className="rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.18em]"
                style={{ borderColor: modeMeta.line, color: modeMeta.accent }}
              >
                {modeMeta.label}
              </div>
            </div>

            <div className="h-[58vh] min-h-[440px] w-full lg:h-full">
              <HaengbokdongWorld3D
                mode={mode}
                selectedResidentId={selectedResidentId}
                onSelectResident={setSelectedResidentId}
              />
            </div>

            <div className="absolute inset-x-0 bottom-0 z-10 grid gap-3 border-t px-5 py-4 backdrop-blur md:grid-cols-3">
              {[
                "광장과 산책로 중심으로 동선을 설계해 캐릭터가 먼저 공간을 점유하게 했습니다.",
                "선택한 주민은 말풍선과 스포트라이트로 부각되어 관계가 시각적으로 드러납니다.",
                "오메가 모드에서는 도시 자체가 학습 인터페이스가 되는 방향을 보여줍니다.",
              ].map((line) => (
                <div key={line} className="text-sm leading-6 text-white/62">
                  {line}
                </div>
              ))}
            </div>
          </section>

          <aside
            className="relative overflow-hidden rounded-[28px] border p-5 shadow-2xl"
            style={{
              background: modeMeta.panel,
              borderColor: modeMeta.line,
            }}
          >
            <div className="space-y-5">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-white/42">
                  <Users className="h-3.5 w-3.5" />
                  Residents
                </div>
                <label
                  className="flex items-center gap-2 rounded-2xl border px-3 py-3"
                  style={{
                    borderColor: "rgba(255,255,255,0.1)",
                    background: "rgba(255,255,255,0.03)",
                  }}
                >
                  <Search className="h-4 w-4 text-white/40" />
                  <input
                    value={searchText}
                    onChange={(event) => setSearchText(event.target.value)}
                    placeholder="주민 검색"
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/34"
                  />
                </label>
              </div>

              <div className="grid max-h-[260px] gap-2 overflow-y-auto pr-1">
                {filteredResidents.map((resident) => {
                  const selected = resident.id === selectedResidentId;
                  return (
                    <button
                      key={resident.id}
                      type="button"
                      onClick={() => setSelectedResidentId(resident.id)}
                      className="rounded-2xl border px-3 py-3 text-left transition-colors"
                      style={{
                        borderColor: selected ? modeMeta.line : "rgba(255,255,255,0.08)",
                        background: selected ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.02)",
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="h-9 w-9 rounded-full"
                          style={{ background: resident.color, boxShadow: `0 0 22px ${resident.color}55` }}
                        />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-white">
                            {resident.name}
                          </div>
                          <div className="truncate text-xs text-white/50">{resident.subtitle}</div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {selectedResident ? (
                <div
                  className="rounded-[26px] border p-4"
                  style={{
                    borderColor: modeMeta.line,
                    background: "rgba(255,255,255,0.03)",
                  }}
                >
                  <div className="flex items-start gap-4">
                    {selectedPortrait ? (
                      <img
                        src={selectedPortrait}
                        alt={selectedResident.name}
                        className="h-20 w-20 rounded-2xl border object-cover"
                        style={{ borderColor: modeMeta.line, background: "rgba(255,255,255,0.04)" }}
                      />
                    ) : null}
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] uppercase tracking-[0.22em] text-white/42">
                        Selected Resident
                      </div>
                      <h3 className="mt-1 text-2xl font-semibold text-white">
                        {selectedResident.name}
                      </h3>
                      <p className="text-sm text-white/58">{selectedResident.subtitle}</p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border px-3 py-3" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                      <div className="text-[11px] uppercase tracking-[0.2em] text-white/38">Level</div>
                      <div className="mt-1 text-2xl font-semibold text-white">{selectedResident.level}</div>
                    </div>
                    <div className="rounded-2xl border px-3 py-3" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                      <div className="text-[11px] uppercase tracking-[0.2em] text-white/38">Bond</div>
                      <div className="mt-1 text-2xl font-semibold text-white">{selectedResident.bond}%</div>
                    </div>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.2em] text-white/38">
                        지금 머무는 층위
                      </div>
                      <div className="mt-1 text-sm leading-6 text-white/72">
                        {selectedResident.venueByMode[mode]}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.2em] text-white/38">
                        Resident Thesis
                      </div>
                      <div className="mt-1 text-sm leading-6 text-white/72">
                        {selectedResident.thesis}
                      </div>
                    </div>
                    <blockquote
                      className="rounded-2xl border px-4 py-3 text-sm leading-6 text-white/78"
                      style={{
                        borderColor: "rgba(255,255,255,0.08)",
                        background: "rgba(255,255,255,0.025)",
                      }}
                    >
                      “{selectedResident.quoteByMode[mode]}”
                    </blockquote>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedResident.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-white/58"
                        style={{ borderColor: "rgba(255,255,255,0.08)" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-white/42">
                  <Trees className="h-3.5 w-3.5" />
                  Tags
                </div>
                <div className="flex flex-wrap gap-2">
                  {HAENGBOKDONG_TAGS.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-white/54"
                      style={{ borderColor: "rgba(255,255,255,0.08)" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
