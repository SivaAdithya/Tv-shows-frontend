package com.example.shows.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class EpisodeEntity {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	int eId;
	String epiName;
	String epiSummary;
	double rating;
	String showName;
	int season;
	int epiNumber;
	String imgUrl;
	String airDate;
	int runTime;
	public EpisodeEntity() {
		super();
		// TODO Auto-generated constructor stub
	}
	public EpisodeEntity(int eId, String epiName, String epiSummary, double rating, String showName, int season,
			int epiNumber, String imgUrl, String airDate, int runTime) {
		super();
		this.eId = eId;
		this.epiName = epiName;
		this.epiSummary = epiSummary;
		this.rating = rating;
		this.showName = showName;
		this.season = season;
		this.epiNumber = epiNumber;
		this.imgUrl = imgUrl;
		this.airDate = airDate;
		this.runTime = runTime;
	}
	public int geteId() {
		return eId;
	}
	public void seteId(int eId) {
		this.eId = eId;
	}
	public String getEpiName() {
		return epiName;
	}
	public void setEpiName(String epiName) {
		this.epiName = epiName;
	}
	public String getEpiSummary() {
		return epiSummary;
	}
	public void setEpiSummary(String epiSummary) {
		this.epiSummary = epiSummary;
	}
	public double getRating() {
		return rating;
	}
	public void setRating(double rating) {
		this.rating = rating;
	}
	public String getShowName() {
		return showName;
	}
	public void setShowName(String showName) {
		this.showName = showName;
	}
	public int getSeason() {
		return season;
	}
	public void setSeason(int season) {
		this.season = season;
	}
	public int getEpiNumber() {
		return epiNumber;
	}
	public void setEpiNumber(int epiNumber) {
		this.epiNumber = epiNumber;
	}
	public String getImgUrl() {
		return imgUrl;
	}
	public void setImgUrl(String imgUrl) {
		this.imgUrl = imgUrl;
	}
	public String getAirDate() {
		return airDate;
	}
	public void setAirDate(String airDate) {
		this.airDate = airDate;
	}
	public int getRunTime() {
		return runTime;
	}
	public void setRunTime(int runTime) {
		this.runTime = runTime;
	}
	
	
}
