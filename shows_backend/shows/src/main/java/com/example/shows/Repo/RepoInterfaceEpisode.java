package com.example.shows.Repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.Query;

import com.example.shows.Model.EpisodeEntity;

@Repository
public interface RepoInterfaceEpisode extends JpaRepository<EpisodeEntity, Integer>{
	
	@Query("SELECT e FROM EpisodeEntity e where LOWER(e.showName) = LOWER(:name)")
	public List<EpisodeEntity>getEpisodeByShowName(String name);
	
	@Query("SELECT e from EpisodeEntity e where LOWER(e.showName) = LOWER(:name) AND e.season = :season AND e.epiNumber = :episode")
	public EpisodeEntity getEpisodeDetail(String name, int season, int episode);
}
