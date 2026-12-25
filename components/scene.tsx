import { SCENES, type SceneName } from "@/lib/scenes";

export function Scene({ name }: { name: SceneName }) {
  return (
    <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: SCENES[name] }} />
  );
}
