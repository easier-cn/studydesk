// GitHub pull-request helpers for the StudyDesk DSH plugin.
// Only Node.js built-ins are used.

export const OFFICIAL_REPOSITORY = "easier-cn/studydesk";

const REPO_SLUG = /^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/;

export function parseRepoSlug(value) {
  if (typeof value !== "string") return null;
  const matched = REPO_SLUG.exec(value.trim());
  return matched ? { owner: matched[1], repo: matched[2] } : null;
}

export function parseGitHubRepo(value) {
  if (typeof value !== "string") return null;
  const text = value.trim();
  const patterns = [
    /^(?:git\+)?https?:\/\/(?:[^@/\s]+@)?github\.com\/([^/]+)\/([^/]+?)(?:\.git)?\/?$/i,
    /^(?:git@|ssh:\/\/git@)github\.com[:/]([^/]+)\/([^/]+?)(?:\.git)?\/?$/i,
    /^git:\/\/github\.com\/([^/]+)\/([^/]+?)(?:\.git)?\/?$/i,
  ];
  for (const pattern of patterns) {
    const matched = pattern.exec(text);
    if (matched) return { owner: matched[1], repo: matched[2] };
  }
  return null;
}

export function parseRepository(value) {
  return parseGitHubRepo(value) || parseRepoSlug(value);
}

export function sameRepository(left, right) {
  if (!left || !right) return false;
  return (
    left.owner.toLowerCase() === right.owner.toLowerCase() &&
    left.repo.toLowerCase() === right.repo.toLowerCase()
  );
}

function encodeRef(ref) {
  return String(ref)
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");
}

export function buildCompareUrl({ baseRepo, baseBranch, headRepo, branch }) {
  const headRef = sameRepository(baseRepo, headRepo)
    ? encodeRef(branch)
    : `${headRepo.owner}:${headRepo.repo}:${encodeRef(branch)}`;
  return `https://github.com/${baseRepo.owner}/${baseRepo.repo}/compare/${encodeRef(baseBranch)}...${headRef}?expand=1`;
}

export function buildGhHead({ baseRepo, headRepo, branch }) {
  return sameRepository(baseRepo, headRepo) ? branch : `${headRepo.owner}:${branch}`;
}
