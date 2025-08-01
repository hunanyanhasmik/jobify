import { ChartsContainer, StatsContainer } from "../components";
import { useQuery } from "@tanstack/react-query";
import customFetch from "../utils/customFetch";

const statsQuery = {
    queryKey: ["stats"],
    queryFn: async () => {
        const response = await customFetch.get("/jobs/stats");
        return response.data;
    },
};

const Stats = () => {
    const { isLoading, isError, data } = useQuery(statsQuery);
    const { defaultStats, monthlyApplications } = data;

    if (isLoading) {
        return <h1>Loading...</h1>;
    }

    if (isError) {
        return <h1>Error...</h1>;
    }

    return (
        <>
            <StatsContainer defaultStats={defaultStats} />
            {monthlyApplications?.length > 1 && (
                <ChartsContainer data={monthlyApplications} />
            )}
        </>
    );
};

export default Stats;
