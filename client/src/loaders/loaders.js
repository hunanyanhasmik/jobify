import { redirect } from "react-router-dom";
import customFetch from "../utils/customFetch";
import { toast } from "react-toastify";

export const dashboardLoader = (queryClient) => async () => {
    try {
        await queryClient.ensureQueryData({
            queryKey: ["user"],
            queryFn: async () => {
                const { data } = await customFetch("/users/current-user");
                return data;
            },
        })
    } catch (error) {
        return redirect("/");
    }
};

export const allJobsLoader = (queryClient) => async ({ request }) => {
    const params = Object.fromEntries([
        ...new URL(request.url).searchParams.entries(),
    ]);

    const { search, jobStatus, jobType, sort, page } = params;
    await queryClient.ensureQueryData({
        queryKey: [
            "jobs",
            search ?? "",
            jobStatus ?? "all",
            jobType ?? "all",
            sort ?? "newest",
            page ?? 1,
        ],
        queryFn: async () => {
            const { data } = await customFetch.get("/jobs", {
                params,
            });
            return data;
        },
    })

    return { searchValues: { ...params } };
};


export const editJobLoader = (queryClient) =>
    async ({ params }) => {
        try {
            await queryClient.ensureQueryData({
                queryKey: ["job", params.id],
                queryFn: async () => {
                    const { data } = await customFetch.get(`/jobs/${params.id}`);
                    return data;
                },
            });

            return params.id;
        } catch (error) {
            toast.error(error?.response?.data?.msg);
            return redirect('/dashboard/all-jobs');
        }
    };

export const adminLoader = async () => {
    try {
        const response = await customFetch.get("/users/admin/app-stats");
        return response.data;

    } catch (error) {
        toast.error('You are not authorized to view this page');
        return redirect('/dashboard');
    }
}


export const statsLoader = (queryClient) => async () => {
    const data = await queryClient.ensureQueryData({
        queryKey: ['stats'],
        queryFn: async () => {
            const response = await customFetch.get('/jobs/stats');
            return response.data;
        },
    });

    return data;
}