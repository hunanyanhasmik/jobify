import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import {
    DashboardLayout,
    Error,
    HomeLayout,
    Landing,
    Login,
    Register,
    AddJob,
    Stats,
    AllJobs,
    Profile,
    Admin,
    EditJob,
} from "./pages";

import {
    registerAction,
    loginAction,
    addJobAction,
    editJobAction,
    deleteJobAction,
    profileAction,
} from "./actions/actions.js";
import {
    dashboardLoader,
    allJobsLoader,
    editJobLoader,
    adminLoader,
    statsLoader,
} from "./loaders/loaders.js";
import DeleteJob from "./pages/DeleteJob.jsx";
import ErrorElement from "./components/ErrorElement.jsx";

const checkDefaultTheme = () => {
    const isDarkTheme = localStorage.getItem("darkTheme") === "true";
    document.body.classList.toggle("dark-theme", isDarkTheme);

    return isDarkTheme;
};

const isDarkThemeEnabled = checkDefaultTheme();

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5,
        },
    },
});

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout />,
        errorElement: <Error />,
        children: [
            {
                index: true,
                element: <Landing />,
            },
            {
                path: "register",
                element: <Register />,
                action: registerAction,
            },
            {
                path: "login",
                element: <Login />,
                action: loginAction(queryClient),
            },
            {
                path: "dashboard",
                element: (
                    <DashboardLayout
                        isDarkThemeEnabled={isDarkThemeEnabled}
                        queryClient={queryClient}
                    />
                ),
                loader: dashboardLoader(queryClient),
                children: [
                    {
                        index: true,
                        element: <AddJob />,
                        action: addJobAction(queryClient),
                    },
                    {
                        path: "stats",
                        element: <Stats />,
                        loader: statsLoader(queryClient),
                        errorElement: <ErrorElement />,
                    },
                    {
                        path: "all-jobs",
                        element: <AllJobs />,
                        loader: allJobsLoader(queryClient),
                        errorElement: <ErrorElement />,
                    },
                    {
                        path: "profile",
                        element: <Profile />,
                        action: profileAction(queryClient),
                    },
                    {
                        path: "admin",
                        element: <Admin />,
                        loader: adminLoader,
                    },
                    {
                        path: "edit-job/:id",
                        element: <EditJob />,
                        loader: editJobLoader(queryClient),
                        action: editJobAction(queryClient),
                    },
                    {
                        path: "delete-job/:id",
                        element: <DeleteJob />,
                        action: deleteJobAction(queryClient),
                    },
                    {
                        path: "stats",
                        element: <Stats />,
                    },
                ],
            },
        ],
    },
]);

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
            <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
    );
}

export default App;
