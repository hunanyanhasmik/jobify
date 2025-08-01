import { JobsContainer, SearchContainer } from "../components";
import { useLoaderData } from "react-router-dom";
import AllJobsContext from "../context/allJobsContext";
import { useQuery } from "@tanstack/react-query";
import customFetch from "../utils/customFetch";

const allJobsQuery = (params) => {
    const { search, jobStatus, jobType, sort, page } = params;
    return {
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
    };
};

const AllJobs = () => {
    const { searchValues } = useLoaderData();
    const { data } = useQuery(allJobsQuery(searchValues));
    return (
        <AllJobsContext.Provider value={{ data, searchValues }}>
            <SearchContainer />
            <JobsContainer />
        </AllJobsContext.Provider>
    );
};

export default AllJobs;
