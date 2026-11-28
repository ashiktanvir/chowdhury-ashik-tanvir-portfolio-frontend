
import { useState } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import BlogDetail from "./pages/BlogDetail";
import { useQuery } from "@tanstack/react-query";
import {
  FiArrowRight,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiCode,
} from "react-icons/fi";
import api from "./api/axios";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminDashboard from "./pages/AdminDashboard";

function useProfile() {
  return useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const response = await api.get("/profile/");
      return response.data;
    },
  });
}

function useSkills() {
  return useQuery({
    queryKey: ["skills"],
    queryFn: async () => {
      const response = await api.get("/skills/");
      return response.data;
    },
  });
}

function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const response = await api.get("/projects/");
      return response.data;
    },
  });
}


function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const response = await api.get("/categories/");
      return response.data;
    },
  });
}

function useTags() {
  return useQuery({
    queryKey: ["tags"],
    queryFn: async () => {
      const response = await api.get("/tags/");
      return response.data;
    },
  });
}

function usePosts({ search = "", category = "", tag = "", page = 1 } = {}) {
  return useQuery({
    queryKey: ["posts", { search, category, tag, page }],
    queryFn: async () => {
      const params = {};

      if (search.trim()) {
        params.search = search.trim();
      }

      if (category) {
        params.category = category;
      }

      if (tag) {
        params.tags = tag;
      }

      if (page > 1) {
        params.page = page;
      }

      const response = await api.get("/posts/", { params });
      return response.data;
    },
    placeholderData: (previousData) => previousData,
  });
}


function useExperiences() {
  return useQuery({
    queryKey: ["experiences"],
    queryFn: async () => {
      const response = await api.get("/experiences/");
      return response.data;
    },
  });
}

function useEducation() {
  return useQuery({
    queryKey: ["education"],
    queryFn: async () => {
      const response = await api.get("/education/");
      return response.data;
    },
  });
}

function getItems(data) {
  if (Array.isArray(data)) return data;
  return data?.results ?? [];
}

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mb-10">
      <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

// function App() {
function Portfolio() {
  const profileQuery = useProfile();
  const skillsQuery = useSkills();
  const projectsQuery = useProjects();
  const experiencesQuery = useExperiences();
  const educationQuery = useEducation();
  const categoriesQuery = useCategories();
  const tagsQuery = useTags();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [tag, setTag] = useState("");
  const [page, setPage] = useState(1);

  const profile = profileQuery.data ?? {};
  const skills = getItems(skillsQuery.data);
  const projects = getItems(projectsQuery.data);
  const experiences = getItems(experiencesQuery.data);
  const education = getItems(educationQuery.data);
  const categories = getItems(categoriesQuery.data);
  const tags = getItems(tagsQuery.data);
  const postsQuery = usePosts({ search, category, tag, page });
  const posts = getItems(postsQuery.data);
  const totalPages = Math.max(
    1,
    Math.ceil((postsQuery.data?.count ?? posts.length) / 10),
  );

  const displayName =
    profile.name || profile.full_name || "Your Name";

  const bio =
    profile.bio ||
    "IT professional and full-stack developer building useful, reliable digital experiences.";
  const location = useLocation();
  const navigate = useNavigate();

  const isLoggedIn = Boolean(localStorage.getItem("access_token"));

  function handleLogout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    navigate("/login", { replace: true });
  }
  const blogMatch = location.pathname.match(/^\/blog\/(\d+)\/?$/);

  if (blogMatch) {
    return <BlogDetail />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#home" className="text-xl font-black">
            Dev<span className="text-indigo-600">Folio</span>
          </a>

          <div className="hidden gap-6 text-sm font-medium md:flex">
            <a href="#about" className="hover:text-indigo-600">
              About
            </a>

            <a href="#experience" className="hover:text-indigo-600">
              Experience
            </a>

            <a href="#education" className="hover:text-indigo-600">
              Education
            </a>

            <a href="#skills" className="hover:text-indigo-600">
              Skills
            </a>

            <a href="#projects" className="hover:text-indigo-600">
              Projects
            </a>

            <a href="#blog" className="hover:text-indigo-600">
              Blog
            </a>

            <a href="#contact" className="hover:text-indigo-600">
              Contact
            </a>
          </div>


          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Contact me
            </a>

            {isLoggedIn && (
              <>
                <button
                  type="button"
                  onClick={() => navigate("/admin")}
                  className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Admin
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
                >
                  Logout
                </button>
              </>
            )}
          </div>

        </nav>
      </header>

      <main>
        <section
          id="home"
          className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 md:grid-cols-2 md:py-32"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700">
              <FiCode /> Welcome to my portfolio
            </span>

            <h1 className="mt-7 text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Hello, I'm
              <span className="block text-indigo-600">
                {displayName}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              {profile.title || "IT Professional | Full-Stack Developer"}
            </p>

            <p className="mt-4 max-w-xl leading-7 text-slate-600">
              {bio}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 font-semibold text-white hover:bg-indigo-700"
              >
                Explore my work <FiArrowRight />
              </a>

              <a
                href="#about"
                className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-semibold hover:border-indigo-300"
              >
                About me
              </a>
            </div>

            <div className="mt-8 flex gap-5 text-slate-500">
              <a href="https://github.com/" aria-label="GitHub">
                <FiGithub size={22} />
              </a>
              <a href="https://linkedin.com/" aria-label="LinkedIn">
                <FiLinkedin size={22} />
              </a>
              <a href="#contact" aria-label="Email">
                <FiMail size={22} />
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
              <FiCode size={38} />
            </div>

            <h2 className="mt-6 text-2xl font-bold">
              Building with purpose
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              Combining professional IT experience with modern web
              technologies to create maintainable applications.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {["Python", "Django REST", "React", "PostgreSQL"].map(
                (technology) => (
                  <div
                    key={technology}
                    className="rounded-xl bg-slate-50 p-3 text-sm font-semibold"
                  >
                    {technology}
                  </div>
                ),
              )}
            </div>
          </div>
        </section>

        <section id="about" className="bg-white py-20">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle
              eyebrow="About me"
              title="Technology with purpose"
              description={bio}
            />
            <p className="max-w-3xl leading-8 text-slate-600">
              {profile.about || bio}
            </p>
          </div>
        </section>

        <section id="experience" className="bg-white py-20">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle
              eyebrow="My journey"
              title="Professional experience"
              description="Experience and responsibilities throughout my career."
            />

            {experiencesQuery.isLoading ? (
              <p className="text-slate-500">Loading experience...</p>
            ) : experiencesQuery.isError ? (
              <p className="text-amber-700">
                Unable to load experience data.
              </p>
            ) : experiences.length === 0 ? (
              <p className="text-slate-500">
                No experience records available yet.
              </p>
            ) : (
              <div className="space-y-5">
                {experiences.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-slate-200 p-6"
                  >
                    <h3 className="text-xl font-bold">
                      {item.position || item.job_title || item.title}
                    </h3>
                    <p className="mt-1 font-medium text-indigo-600">
                      {item.company || item.organization || ""}
                    </p>
                    <p className="mt-2 text-sm text-slate-500">
                      {[item.start_date, item.end_date || (item.is_current ? "Present" : "")]
                        .filter(Boolean)
                        .join(" — ")}
                    </p>
                    {item.description && (
                      <p className="mt-4 leading-7 text-slate-600">
                        {item.description}
                      </p>
                    )}

                  </article>
                ))}
              </div>
            )}
          </div>
        </section>


        <section id="education" className="py-20">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle
              eyebrow="Academic background"
              title="Education"
              description="My academic qualifications and learning journey."
            />

            {educationQuery.isLoading ? (
              <p className="text-slate-500">Loading education...</p>
            ) : educationQuery.isError ? (
              <p className="text-amber-700">
                Unable to load education data.
              </p>
            ) : education.length === 0 ? (
              <p className="text-slate-500">
                No education records available yet.
              </p>
            ) : (
              <div className="grid gap-5 md:grid-cols-2">
                {education.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-slate-200 bg-white p-6"
                  >
                    <h3 className="text-xl font-bold">
                      {item.degree || item.qualification || item.title}
                    </h3>
                    <p className="mt-2 font-medium text-indigo-600">
                      {item.institution || item.school || item.university || ""}
                    </p>
                    {item.field_of_study && (
                      <p className="mt-2 text-slate-600">
                        {item.field_of_study}
                      </p>
                    )}
                    <p className="mt-2 text-sm text-slate-500">
                      {[item.start_date, item.end_date]
                        .filter(Boolean)
                        .join(" — ")}
                    </p>
                    {item.description && (
                      <p className="mt-4 leading-7 text-slate-600">
                        {item.description}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="skills" className="py-20">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle
              eyebrow="My expertise"
              title="Skills and technologies"
              description="Technologies and capabilities from my professional toolkit."
            />

            {skillsQuery.isLoading ? (
              <p className="text-slate-500">Loading skills...</p>
            ) : skillsQuery.isError ? (
              <p className="text-amber-700">
                Skills could not be loaded. Check the Django API.
              </p>
            ) : skills.length === 0 ? (
              <p className="text-slate-500">No skills have been added yet.</p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {skills.map((skill) => (
                  <article
                    key={skill.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <h3 className="font-bold">{skill.name}</h3>
                    <p className="mt-2 text-sm text-slate-500">
                      {skill.category || "Technical skill"}
                    </p>
                    {skill.proficiency != null && (
                      <p className="mt-3 text-sm font-medium text-indigo-600">
                        Proficiency: {skill.proficiency}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="projects" className="bg-white py-20">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle
              eyebrow="Selected work"
              title="Projects that solve problems"
              description="A selection of projects and practical implementations."
            />

            {projectsQuery.isLoading ? (
              <p className="text-slate-500">Loading projects...</p>
            ) : projectsQuery.isError ? (
              <p className="text-amber-700">
                Projects could not be loaded. Check the Django API.
              </p>
            ) : projects.length === 0 ? (
              <p className="text-slate-500">
                No projects have been added yet.
              </p>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                  <article
                    key={project.id}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:shadow-lg"
                  >
                    <h3 className="text-xl font-bold">{project.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600">
                      {project.description || project.summary}
                    </p>
                    {project.tech_stack && (
                      <p className="mt-4 text-sm text-indigo-600">
                        {Array.isArray(project.tech_stack)
                          ? project.tech_stack
                            .map((item) =>
                              typeof item === "string"
                                ? item
                                : item.name,
                            )
                            .join(" · ")
                          : project.tech_stack}
                      </p>
                    )}
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex items-center gap-2 font-semibold text-indigo-600"
                      >
                        View project <FiArrowRight />
                      </a>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="blog" className="py-20">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle
              eyebrow="From my blog"
              title="Latest articles"
              description="Ideas, lessons, and insights from my journey in technology."
            />

            <div className="mb-8 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-3">
              <div className="md:col-span-1">
                <label
                  htmlFor="blog-search"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Search articles
                </label>
                <input
                  id="blog-search"
                  type="search"
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setPage(1);
                  }}
                  placeholder="Search Django, React..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label
                  htmlFor="blog-category"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Category
                </label>
                <select
                  id="blog-category"
                  value={category}
                  onChange={(event) => {
                    setCategory(event.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  <option value="">All categories</option>
                  {categories.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="blog-tag"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Tag
                </label>
                <select
                  id="blog-tag"
                  value={tag}
                  onChange={(event) => {
                    setTag(event.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  <option value="">All tags</option>
                  {tags.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {postsQuery.isLoading ? (
              <p className="text-slate-500">Loading articles...</p>
            ) : postsQuery.isError ? (
              <p className="text-amber-700">
                Unable to load articles. Please check the Django API.
              </p>
            ) : posts.length === 0 ? (
              <p className="text-slate-500">
                No published articles available yet.
              </p>
            ) : (
              <>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {posts.map((post) => (
                    <article
                      key={post.id}
                      className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                    >
                      <p className="text-sm font-medium text-indigo-600">
                        {post.category?.name || post.category_name || "Article"}
                      </p>

                      <h3 className="mt-3 text-xl font-bold">
                        {post.title}
                      </h3>

                      <p className="mt-3 flex-1 leading-7 text-slate-600">
                        {post.excerpt ||
                          post.summary ||
                          post.meta_description ||
                          "Read this article to learn more."}
                      </p>

                      {post.published_at && (
                        <p className="mt-4 text-sm text-slate-500">
                          {new Date(post.published_at).toLocaleDateString(
                            undefined,
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            },
                          )}
                        </p>
                      )}

                      <a
                        href={`/blog/${post.id}`}
                        className="mt-5 inline-flex items-center font-semibold text-indigo-600 hover:text-indigo-800"
                      >
                        Read article →
                      </a>
                    </article>
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      disabled={page === 1}
                      onClick={() => setPage((currentPage) => currentPage - 1)}
                      className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Previous
                    </button>

                    {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                      (pageNumber) => (
                        <button
                          key={pageNumber}
                          type="button"
                          onClick={() => setPage(pageNumber)}
                          className={`rounded-lg px-4 py-2 text-sm font-semibold ${pageNumber === page
                            ? "bg-indigo-600 text-white"
                            : "border border-slate-300 bg-white text-slate-700 hover:border-indigo-400"
                            }`}
                        >
                          {pageNumber}
                        </button>
                      ),
                    )}

                    <button
                      type="button"
                      disabled={page === totalPages}
                      onClick={() => setPage((currentPage) => currentPage + 1)}
                      className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </section>



        <section id="contact" className="bg-slate-900 py-20 text-white">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle
              eyebrow="Get in touch"
              title="Let's work together"
              description="Have an idea or opportunity? I'd be happy to hear from you."
            />
            <a
              href="mailto:hello@example.com"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 font-semibold text-white hover:bg-indigo-400"
            >
              <FiMail /> Send me an email
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 text-sm text-slate-500">
          <span>© {new Date().getFullYear()} {displayName}</span>
          <span>Built with React and Django REST Framework</span>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="/login" element={<Login />} />
      <Route path="/blog/:id" element={<BlogDetail />} />
      <Route path="*" element={<Portfolio />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminDashboard />} />
      </Route>
    </Routes>
  );
}

export default App;