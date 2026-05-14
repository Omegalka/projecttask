export interface Board {
  id: string;
  name: string;
  description: string;
  authorId: string;
}

export interface CreateBoardRequest {
  name: string;
  description: string;
}

export interface UpdateBoardRequest {
  boardId: string;
  name: string;
  description: string;
}