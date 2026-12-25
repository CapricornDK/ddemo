// version.json is written by the deploy job, so it does not exist locally.
const build = document.getElementById("build");

fetch("version.json", { cache: "no-store" })
  .then((res) => (res.ok ? res.json() : Promise.reject()))
  .then(({ commit, deployedAt }) => {
    const when = new Date(deployedAt).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
    build.textContent = `Live version: commit ${commit.slice(0, 7)}, deployed ${when}`;
  })
  .catch(() => {
    build.textContent = "This copy was not deployed by the pipeline.";
  });
