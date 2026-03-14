import fetch from "node-fetch";

const baseUrl = "https://liutentor.lukasabbe.com";

/**
 * Get all courses in LIU
 * @returns List of all courses
 */
export const getCourses = async () : Promise<string[] | null> => {
    const coursesRaw = await fetch(`${baseUrl}/api/courses`);

    if(!coursesRaw.ok){
        return null
    }

    return await coursesRaw.json() as string[];
}

/**
 * Returns the statistic for a specifc course
 * @param courseCode course code
 * @returns 
 */
export const getCourseStatistic = async (courseCode: string): Promise<DataCourseStatistic | null> => {
    const coursesRaw = await fetch(`${baseUrl}/api/courses/${courseCode}`);

    if(!coursesRaw.ok){
        return null
    }

    return await coursesRaw.json() as DataCourseStatistic;
}


export type DataCourseStatistic = {
    courseCode: string,
    courseTitle: LanguageContent,
    lastUpdatedTimestamp: string,
    modules: Module[],
    evaluationReports: EvaliuateData[]
}

export type EvaliuateData = {
    reportId: number,
    reportDate: string,
    scores: Scores
}

export type Scores = {
    1: number,
    2: number,
    3: number,
    4: number,
    5: number
}

export type LanguageContent = {
    en: string,
    sv: string
}

export type Grade = {
    grade: string,
    gradeOrder: number,
    quantity: number
}

export type Module = {
    moduleCode: string,
    moduleTitle: LanguageContent
    date: string,
    grades: Grade[]
}