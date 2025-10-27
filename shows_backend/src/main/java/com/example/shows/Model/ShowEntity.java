package com.example.shows.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class ShowEntity {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	int showId;
	String showName;
	String showSummary;
	double rating;
	int seasons;
	double averageRuntime;
	String imageUrl;
	String status;
	String genres;
	String startDate;
	String airDay;
	String airTime;
	String country;
	String language;
	public ShowEntity() {
		super();
		// TODO Auto-generated constructor stub
	}
	public ShowEntity(int showId, String showName, String showSummary, double rating, int seasons,
			double averageRuntime, String imageUrl, String status, String genres, String startDate, String airDay,
			String airTime, String country, String language) {
		super();
		this.showId = showId;
		this.showName = showName;
		this.showSummary = showSummary;
		this.rating = rating;
		this.seasons = seasons;
		this.averageRuntime = averageRuntime;
		this.imageUrl = imageUrl;
		this.status = status;
		this.genres = genres;
		this.startDate = startDate;
		this.airDay = airDay;
		this.airTime = airTime;
		this.country = country;
		this.language = language;
	}
	public int getShowId() {
		return showId;
	}
	public void setShowId(int showId) {
		this.showId = showId;
	}
	public String getShowName() {
		return showName;
	}
	public void setShowName(String showName) {
		this.showName = showName;
	}
	public String getShowSummary() {
		return showSummary;
	}
	public void setShowSummary(String showSummary) {
		this.showSummary = showSummary;
	}
	public double getRating() {
		return rating;
	}
	public void setRating(double rating) {
		this.rating = rating;
	}
	public int getSeasons() {
		return seasons;
	}
	public void setSeasons(int seasons) {
		this.seasons = seasons;
	}
	public double getAverageRuntime() {
		return averageRuntime;
	}
	public void setAverageRuntime(double averageRuntime) {
		this.averageRuntime = averageRuntime;
	}
	public String getImageUrl() {
		return imageUrl;
	}
	public void setImageUrl(String imageUrl) {
		this.imageUrl = imageUrl;
	}
	public String getStatus() {
		return status;
	}
	public void setStatus(String status) {
		this.status = status;
	}
	public String getGenres() {
		return genres;
	}
	public void setGenres(String genres) {
		this.genres = genres;
	}
	public String getStartDate() {
		return startDate;
	}
	public void setStartDate(String startDate) {
		this.startDate = startDate;
	}
	public String getAirDay() {
		return airDay;
	}
	public void setAirDay(String airDay) {
		this.airDay = airDay;
	}
	public String getAirTime() {
		return airTime;
	}
	public void setAirTime(String airTime) {
		this.airTime = airTime;
	}
	public String getCountry() {
		return country;
	}
	public void setCountry(String country) {
		this.country = country;
	}
	public String getLanguage() {
		return language;
	}
	public void setLanguage(String language) {
		this.language = language;
	}
	
	
	
}
