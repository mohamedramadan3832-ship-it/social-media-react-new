export interface  pagination {
    currentPage: number;
    numberOfPage: number;
    limit: number;
    nextPage: number | null;
    total: number;

}

export  interface CommentsPagination {
    currentPage: number;
    numberOfPage: number;
    limit: number;
    total: number;

}