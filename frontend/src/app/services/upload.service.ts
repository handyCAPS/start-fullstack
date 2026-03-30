import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

export interface UploadImageResponse {
  path: string;
  publicUrl: string;
}

@Injectable({
  providedIn: 'root',
})
export class UploadService {
  private readonly backendUrl = 'http://localhost:3000';

  constructor(private readonly apiService: HttpClient) {}

  private isValidImageType(type: string): boolean {
    return [
      'image/png',
      'image/jpeg',
      'image/jpg',
      'image/gif',
      'image/webp',
    ].includes(type);
  }

  public uploadImage(file: File): Observable<UploadImageResponse> {
    if (!file) {
      throw new Error('File is required');
    }

    if (!this.isValidImageType(file.type)) {
      throw new Error('Unsupported image type: ' + file.type);
    }

    const formData = new FormData();
    formData.append('image', file, file.name);

    return this.apiService
      .post<{ path: string }>(`${this.backendUrl}/upload-image`, formData)
      .pipe(
        map((result) => {
          console.log('result', result);
          const { path } = result;
          return {
            path: path,
            publicUrl: 'http://localhost:3000/' + path,
          };
        }),
      );
  }
}
