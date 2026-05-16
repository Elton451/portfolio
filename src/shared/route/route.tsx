import AboutPage from "@modules/about";
import BlogPage from "@modules/blog";
import HomePage from "@modules/home";
import ProjectsPage from "@modules/projects";
import { Routes, Route } from "react-router";

const LocalRouter = () => {
	return (
		<Routes>
			<Route element={<HomePage />} path="/" />
			<Route element={<BlogPage />} path="/blog" />
			<Route element={<AboutPage />} path="/about" />
			<Route element={<ProjectsPage />} path="/projects" />
		</Routes>
	);
};

export default LocalRouter;
