import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// Enum for like state - similar to YouTube's data structure
export enum LikeState {
  LIKED = 'LIKED',
  DISLIKED = 'DISLIKED',
  NONE = 'NONE'
}

// Interface for like/dislike response - similar to YouTube's API
export interface LikeResponse {
  status: 'success' | 'error';
  likeCount: number;
  unlikeCount: number;
  likeState: LikeState;
  timestamp: number;
  message?: string;
}

export interface userNameD {
  id?: string;
  personalityName: string;
  personalityQuote: string;
  personalityImage: string;
  likeCount?: number;
  unlikeCount?: number;
  userLikeState?: LikeState;
}

@Component({
  selector: 'app-banner',
  imports: [FormsModule, CommonModule],
  templateUrl: './banner.html',
  styleUrl: './banner.css',
})

export class Banner {
  @Input()
  userName: userNameD = {
    personalityName: '',
    personalityQuote: '',
    personalityImage: '',
    id: '',
    likeCount: 0,
    unlikeCount: 0,
    userLikeState: LikeState.NONE
  };

  // Current like state
  likeState: LikeState = LikeState.NONE;

  // Like and unlike counts
  likeCount: number = 0;
  unlikeCount: number = 0;

  ngOnInit() {
    // Initialize with input data
    this.likeState = this.userName.userLikeState || LikeState.NONE;
    this.likeCount = this.userName.likeCount || 0;
    this.unlikeCount = this.userName.unlikeCount || 0;
  }

  /**
   * Toggle like state
   * - If not liked, like it
   * - If already liked, remove the like
   */
  toggleLike(): void {
    if (this.likeState === LikeState.LIKED) {
      // Remove like
      this.likeState = LikeState.NONE;
      this.likeCount--;
    } else if (this.likeState === LikeState.DISLIKED) {
      // Switch from dislike to like
      this.likeState = LikeState.LIKED;
      this.likeCount++;
      this.unlikeCount--;
    } else {
      // Add like
      this.likeState = LikeState.LIKED;
      this.likeCount++;
    }

    // Call API to persist the like
    this.persistLikeState();
  }

  /**
   * Toggle unlike/dislike state
   * - If not disliked, dislike it
   * - If already disliked, remove the dislike
   */
  toggleUnlike(): void {
    if (this.likeState === LikeState.DISLIKED) {
      // Remove dislike
      this.likeState = LikeState.NONE;
      this.unlikeCount--;
    } else if (this.likeState === LikeState.LIKED) {
      // Switch from like to dislike
      this.likeState = LikeState.DISLIKED;
      this.unlikeCount++;
      this.likeCount--;
    } else {
      // Add dislike
      this.likeState = LikeState.DISLIKED;
      this.unlikeCount++;
    }

    // Call API to persist the unlike state
    this.persistLikeState();
  }

  /**
   * Persist like/dislike state to backend
   * Make an HTTP request to save the user's preference
   */
  private persistLikeState(): void {
    // TODO: Implement API call
    // Example:
    // this.http.post<LikeResponse>(
    //   `/api/personalities/${this.userName.id}/like-state`,
    //   { likeState: this.likeState }
    // ).subscribe({
    //   next: (response: LikeResponse) => {
    //     console.log('Like state saved:', response);
    //   },
    //   error: (error) => {
    //     console.error('Error saving like state:', error);
    //   }
    // });

    console.log(`Like state updated: ${this.likeState}, Likes: ${this.likeCount}, Dislikes: ${this.unlikeCount}`);
  }

  /**
   * Get like data for API request
   */
  getLikeData() {
    return {
      personalityId: this.userName.id,
      likeState: this.likeState,
      likeCount: this.likeCount,
      unlikeCount: this.unlikeCount,
      timestamp: Date.now()
    };
  }
}
